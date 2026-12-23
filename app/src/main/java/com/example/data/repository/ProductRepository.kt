package com.example.data.repository

import android.content.Context
import android.net.Uri
import com.example.data.local.AdditiveAssetsDataSource
import com.example.data.local.ProductHistoryDao
import com.example.data.local.ProductHistoryEntity
import com.example.data.remote.OffProductDto
import com.example.data.remote.OpenFoodFactsApi
import com.example.domain.model.Additive
import com.example.domain.model.AppLanguage
import com.example.domain.model.FoodProduct
import com.example.domain.model.NovaResult
import com.example.domain.model.NutriScoreGrade
import com.example.domain.model.NutriScoreResult
import com.example.domain.model.NutrimentsPer100g
import com.example.domain.model.ScoreSource
import com.example.domain.model.UserProfile
import com.example.domain.scoring.NovaEstimator
import com.example.domain.scoring.NutriScore2023Calculator
import com.example.domain.scoring.ProductAnalyzer
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaTypeOrNull
import okhttp3.MultipartBody
import okhttp3.RequestBody.Companion.toRequestBody

sealed class LookupOutcome {
    data class Success(val product: FoodProduct) : LookupOutcome()
    data class NotFound(val barcode: String) : LookupOutcome()
    data class Error(val messagePt: String, val messageEn: String) : LookupOutcome()
}

class ProductRepository(
    private val context: Context,
    private val api: OpenFoodFactsApi,
    private val dao: ProductHistoryDao,
    private val additivesSource: AdditiveAssetsDataSource
) {
    val allAdditives: List<Additive> get() = additivesSource.loadAll()

    fun findAdditive(code: String): Additive? = additivesSource.findByCode(code)

    fun observeHistory(profile: UserProfile): Flow<List<FoodProduct>> =
        dao.observeAll().map { list -> list.map { it.toDomain(profile) } }

    fun observeFavorites(profile: UserProfile): Flow<List<FoodProduct>> =
        dao.observeFavorites().map { list -> list.map { it.toDomain(profile) } }

    suspend fun getCachedProduct(barcode: String, profile: UserProfile): FoodProduct? =
        dao.getByBarcode(barcode)?.toDomain(profile)

    suspend fun lookupBarcode(rawBarcode: String, profile: UserProfile): LookupOutcome = withContext(Dispatchers.IO) {
        val barcode = rawBarcode.filter { it.isDigit() }
        if (barcode.length < 7) {
            return@withContext LookupOutcome.Error(
                "Código de barras inválido (mínimo 7 dígitos).",
                "Invalid barcode (minimum 7 digits)."
            )
        }
        val existingFav = dao.getByBarcode(barcode)?.isFavorite ?: false
        return@withContext try {
            val response = api.getProductByBarcode(barcode)
            val dto = response.product
            if (response.status == 1 && dto != null) {
                val product = dto.toDomain(barcode, profile, existingFav)
                dao.upsert(product.toEntity())
                LookupOutcome.Success(product)
            } else {
                // Fallback to cached local version if any
                val cached = dao.getByBarcode(barcode)?.toDomain(profile)
                if (cached != null) LookupOutcome.Success(cached) else LookupOutcome.NotFound(barcode)
            }
        } catch (_: Exception) {
            val cached = dao.getByBarcode(barcode)?.toDomain(profile)
            if (cached != null) {
                LookupOutcome.Success(cached)
            } else {
                LookupOutcome.Error(
                    "Sem ligação ao Open Food Facts. Verifica a internet ou usa o modo Texto (OCR).",
                    "Could not reach Open Food Facts. Check your connection or use Text (OCR) mode."
                )
            }
        }
    }

    suspend fun analyzeOcrText(rawText: String, profile: UserProfile): FoodProduct = withContext(Dispatchers.Default) {
        val cleaned = rawText.trim().replace("\n", " ").replace(Regex("\\s+"), " ")
        val matched = ProductAnalyzer.matchAdditives(cleaned, emptyList(), allAdditives)
        val nova = NovaEstimator.estimateFromIngredients(cleaned, matched)
        val alerts = ProductAnalyzer.buildAlerts(
            ingredientsText = cleaned,
            allergensTags = emptyList(),
            matchedAdditives = matched,
            nutriScoreGrade = NutriScoreGrade.UNKNOWN,
            sugarsPer100 = null,
            saltPer100 = null,
            profile = profile
        )
        val id = "ocr_${System.currentTimeMillis()}"
        val product = FoodProduct(
            barcode = id,
            name = if (profile.language == AppLanguage.EN) "Scanned ingredients (OCR)" else "Ingredientes lidos (OCR)",
            brand = "ML Kit on-device",
            imageUrl = null,
            categoryTag = null,
            categoryName = if (profile.language == AppLanguage.EN) "Label scan" else "Leitura de rótulo",
            quantity = null,
            ingredientsText = cleaned,
            parsedIngredientTokens = ProductAnalyzer.tokenizeIngredients(cleaned),
            allergensTags = emptyList(),
            additiveCodes = matched.map { it.code },
            isBeverage = false,
            isWater = false,
            nutriments = NutrimentsPer100g(),
            nutriScore = NutriScoreResult(
                grade = NutriScoreGrade.UNKNOWN,
                source = ScoreSource.UNAVAILABLE,
                notePt = "Análise apenas da lista de ingredientes (sem tabela nutricional).",
                noteEn = "Ingredients-only analysis (no nutrition table)."
            ),
            nova = nova,
            matchedAdditives = matched,
            personalizedAlerts = alerts,
            isFavorite = false,
            scannedAt = System.currentTimeMillis(),
            isFromOcr = true
        )
        dao.upsert(product.toEntity())
        product
    }

    suspend fun searchProductsOnline(query: String, profile: UserProfile): Result<List<FoodProduct>> =
        withContext(Dispatchers.IO) {
            runCatching {
                val res = api.searchProducts(query.trim())
                res.products
                    .filter { !it.code.isNullOrBlank() && (!it.productName.isNullOrBlank() || !it.productNamePt.isNullOrBlank()) }
                    .take(15)
                    .map { it.toDomain(it.code.orEmpty(), profile, false) }
            }
        }

    suspend fun cacheAndReturn(product: FoodProduct): FoodProduct = withContext(Dispatchers.IO) {
        val existingFav = dao.getByBarcode(product.barcode)?.isFavorite ?: product.isFavorite
        val updated = product.copy(isFavorite = existingFav, scannedAt = System.currentTimeMillis())
        dao.upsert(updated.toEntity())
        updated
    }

    suspend fun fetchHealthierAlternatives(product: FoodProduct, profile: UserProfile): Result<List<FoodProduct>> =
        withContext(Dispatchers.IO) {
            runCatching {
                val tag = product.categoryTag?.takeIf { it.isNotBlank() } ?: return@runCatching emptyList()
                val cleanTag = tag.substringAfter(":")
                val res = api.searchByCategory(cleanTag)
                val baseNutriRank = product.nutriScore.grade.rank()
                val baseNova = product.nova.group ?: 5

                res.products
                    .filter { !it.code.isNullOrBlank() && it.code != product.barcode }
                    .map { it.toDomain(it.code.orEmpty(), profile, false) }
                    .filter { alt ->
                        val altRank = alt.nutriScore.grade.rank()
                        val altNova = alt.nova.group ?: 5
                        alt.nutriScore.grade != NutriScoreGrade.UNKNOWN &&
                            (altRank < baseNutriRank || (altRank == baseNutriRank && altNova < baseNova))
                    }
                    .sortedWith(
                        compareBy<FoodProduct> { it.nutriScore.grade.rank() }
                            .thenBy { it.nova.group ?: 5 }
                            .thenBy { it.matchedAdditives.size }
                    )
                    .take(3)
            }
        }

    suspend fun toggleFavorite(barcode: String, currentFavorite: Boolean) = withContext(Dispatchers.IO) {
        dao.setFavorite(barcode, !currentFavorite)
    }

    suspend fun deleteHistoryItem(barcode: String) = withContext(Dispatchers.IO) {
        dao.deleteByBarcode(barcode)
    }

    suspend fun clearHistory() = withContext(Dispatchers.IO) {
        dao.clearAll()
    }

    suspend fun contributeToOpenFoodFacts(
        barcode: String,
        name: String,
        brand: String,
        ingredients: String,
        lang: AppLanguage,
        frontUri: Uri?,
        ingredientsUri: Uri?,
        nutritionUri: Uri?
    ): Result<Unit> = withContext(Dispatchers.IO) {
        runCatching {
            val cleanCode = barcode.filter { it.isDigit() }
            require(cleanCode.length >= 7) { "Invalid barcode" }
            api.contributeProductMetadata(
                code = cleanCode,
                productName = name.trim(),
                brands = brand.trim(),
                ingredientsText = ingredients.trim(),
                lang = lang.code
            )
            uploadOptionalImage(cleanCode, "front_${lang.code}", frontUri)
            uploadOptionalImage(cleanCode, "ingredients_${lang.code}", ingredientsUri)
            uploadOptionalImage(cleanCode, "nutrition_${lang.code}", nutritionUri)
            Unit
        }
    }

    private suspend fun uploadOptionalImage(barcode: String, field: String, uri: Uri?) {
        if (uri == null) return
        val rawBytes = context.contentResolver.openInputStream(uri)?.use { it.readBytes() } ?: return
        // Re-encode to clean JPEG so original EXIF/GPS metadata is stripped before external upload
        val bitmap = android.graphics.BitmapFactory.decodeByteArray(rawBytes, 0, rawBytes.size) ?: return
        val cleanBytes = java.io.ByteArrayOutputStream().use { out ->
            bitmap.compress(android.graphics.Bitmap.CompressFormat.JPEG, 88, out)
            bitmap.recycle()
            out.toByteArray()
        }
        val filePart = MultipartBody.Part.createFormData(
            "imgupload_$field",
            "$field.jpg",
            cleanBytes.toRequestBody("image/jpeg".toMediaTypeOrNull())
        )
        val codeBody = barcode.toRequestBody("text/plain".toMediaTypeOrNull())
        val fieldBody = field.toRequestBody("text/plain".toMediaTypeOrNull())
        api.uploadProductImage(codeBody, fieldBody, filePart)
    }

    private fun OffProductDto.toDomain(barcode: String, profile: UserProfile, isFav: Boolean): FoodProduct {
        val displayName = when (profile.language) {
            AppLanguage.PT -> productNamePt?.takeIf { it.isNotBlank() } ?: productName ?: productNameEn ?: barcode
            AppLanguage.EN -> productNameEn?.takeIf { it.isNotBlank() } ?: productName ?: productNamePt ?: barcode
        }
        val ingText = when (profile.language) {
            AppLanguage.PT -> ingredientsTextPt?.takeIf { it.isNotBlank() } ?: ingredientsText ?: ingredientsTextEn.orEmpty()
            AppLanguage.EN -> ingredientsTextEn?.takeIf { it.isNotBlank() } ?: ingredientsText ?: ingredientsTextPt.orEmpty()
        }
        val tags = categoriesTags.orEmpty()
        val isWater = tags.any { it.contains("waters", ignoreCase = true) && !it.contains("sweetened", ignoreCase = true) }
        val isBeverage = isWater || tags.any {
            it.contains("beverages", ignoreCase = true) ||
                it.contains("drinks", ignoreCase = true) ||
                it.contains("sodas", ignoreCase = true) ||
                it.contains("juices", ignoreCase = true)
        }

        val matchedAdditives = ProductAnalyzer.matchAdditives(ingText, additivesTags.orEmpty(), allAdditives)
        val hasSweeteners = matchedAdditives.any { it.isSweetener } ||
            ingText.contains("edulcorante", ignoreCase = true) ||
            ingText.contains("sweetener", ignoreCase = true)

        val n = nutriments
        val nutrimentsDomain = NutrimentsPer100g(
            energyKj = n?.energyKj100g,
            energyKcal = n?.energyKcal100g,
            fatG = n?.fat100g,
            saturatedFatG = n?.saturatedFat100g,
            carbsG = n?.carbs100g,
            sugarsG = n?.sugars100g,
            fiberG = n?.fiber100g,
            proteinG = n?.proteins100g,
            saltG = n?.salt100g,
            fruitsVegetablesLegumesPct = n?.fvlLegumes100g ?: n?.fvlEstimate100g,
            hasSweeteners = hasSweeteners
        )

        val calculated = NutriScore2023Calculator.calculate(nutrimentsDomain, isBeverage, isWater)
        val officialGrade = NutriScoreGrade.fromString(nutriscoreGrade)
        val finalNutri = if (officialGrade != NutriScoreGrade.UNKNOWN) {
            calculated.copy(
                grade = officialGrade,
                source = ScoreSource.OPEN_FOOD_FACTS,
                notePt = "Nota oficial obtida do Open Food Facts. Barra de componentes calculada com o algoritmo 2023.",
                noteEn = "Official grade from Open Food Facts. Component breakdown calculated with the 2023 algorithm."
            )
        } else {
            calculated
        }

        val novaResult = if (novaGroup != null && novaGroup in 1..4) {
            NovaResult(
                group = novaGroup,
                source = ScoreSource.OPEN_FOOD_FACTS,
                triggerIngredients = matchedAdditives.filter { it.isUltraProcessingMarker }.map { "${it.code} (${it.namePt})" },
                notePt = "Classificação NOVA obtida diretamente do Open Food Facts.",
                noteEn = "NOVA group supplied directly by Open Food Facts."
            )
        } else {
            NovaEstimator.estimateFromIngredients(ingText, matchedAdditives)
        }

        val alerts = ProductAnalyzer.buildAlerts(
            ingredientsText = ingText,
            allergensTags = allergensTags.orEmpty(),
            matchedAdditives = matchedAdditives,
            nutriScoreGrade = finalNutri.grade,
            sugarsPer100 = nutrimentsDomain.sugarsG,
            saltPer100 = nutrimentsDomain.saltG,
            profile = profile
        )

        val bestCategoryTag = tags.lastOrNull { it.startsWith("en:") } ?: tags.lastOrNull()
        val bestCategoryName = categories?.split(",")?.lastOrNull()?.trim() ?: bestCategoryTag?.substringAfter(":")?.replace("-", " ")

        return FoodProduct(
            barcode = barcode,
            name = displayName,
            brand = brands?.takeIf { it.isNotBlank() } ?: "—",
            imageUrl = imageFrontUrl ?: imageFrontSmallUrl,
            categoryTag = bestCategoryTag,
            categoryName = bestCategoryName,
            quantity = quantity,
            ingredientsText = ingText,
            parsedIngredientTokens = ProductAnalyzer.tokenizeIngredients(ingText),
            allergensTags = allergensTags.orEmpty(),
            additiveCodes = matchedAdditives.map { it.code },
            isBeverage = isBeverage,
            isWater = isWater,
            nutriments = nutrimentsDomain,
            nutriScore = finalNutri,
            nova = novaResult,
            matchedAdditives = matchedAdditives,
            personalizedAlerts = alerts,
            isFavorite = isFav,
            scannedAt = System.currentTimeMillis()
        )
    }

    private fun FoodProduct.toEntity(): ProductHistoryEntity = ProductHistoryEntity(
        barcode = barcode,
        name = name,
        brand = brand,
        imageUrl = imageUrl,
        categoryTag = categoryTag,
        categoryName = categoryName,
        quantity = quantity,
        ingredientsText = ingredientsText,
        allergensCsv = allergensTags.joinToString(","),
        additivesCsv = additiveCodes.joinToString(","),
        isBeverage = isBeverage,
        isWater = isWater,
        nutriScoreGrade = nutriScore.grade.letter,
        nutriScoreSource = nutriScore.source.name,
        novaGroup = nova.group,
        novaSource = nova.source.name,
        novaTriggersCsv = nova.triggerIngredients.joinToString("|"),
        energyKj = nutriments.energyKj,
        energyKcal = nutriments.energyKcal,
        fatG = nutriments.fatG,
        saturatedFatG = nutriments.saturatedFatG,
        carbsG = nutriments.carbsG,
        sugarsG = nutriments.sugarsG,
        fiberG = nutriments.fiberG,
        proteinG = nutriments.proteinG,
        saltG = nutriments.saltG,
        fruitsVegPct = nutriments.fruitsVegetablesLegumesPct,
        hasSweeteners = nutriments.hasSweeteners,
        isFavorite = isFavorite,
        isFromOcr = isFromOcr,
        scannedAt = scannedAt
    )

    private fun ProductHistoryEntity.toDomain(profile: UserProfile): FoodProduct {
        val nutrimentsDomain = NutrimentsPer100g(
            energyKj = energyKj,
            energyKcal = energyKcal,
            fatG = fatG,
            saturatedFatG = saturatedFatG,
            carbsG = carbsG,
            sugarsG = sugarsG,
            fiberG = fiberG,
            proteinG = proteinG,
            saltG = saltG,
            fruitsVegetablesLegumesPct = fruitsVegPct,
            hasSweeteners = hasSweeteners
        )
        val matched = additivesCsv.split(",").filter { it.isNotBlank() }.mapNotNull { findAdditive(it) }
        val calc = NutriScore2023Calculator.calculate(nutrimentsDomain, isBeverage, isWater)
        val grade = NutriScoreGrade.fromString(nutriScoreGrade)
        val source = runCatching { ScoreSource.valueOf(nutriScoreSource) }.getOrDefault(ScoreSource.UNAVAILABLE)
        val nutri = calc.copy(grade = if (grade != NutriScoreGrade.UNKNOWN) grade else calc.grade, source = source)
        val novaSrc = runCatching { ScoreSource.valueOf(novaSource) }.getOrDefault(ScoreSource.UNAVAILABLE)
        val nova = NovaResult(
            group = novaGroup,
            source = novaSrc,
            triggerIngredients = novaTriggersCsv.split("|").filter { it.isNotBlank() }
        )
        val allergens = allergensCsv.split(",").filter { it.isNotBlank() }
        return FoodProduct(
            barcode = barcode,
            name = name,
            brand = brand,
            imageUrl = imageUrl,
            categoryTag = categoryTag,
            categoryName = categoryName,
            quantity = quantity,
            ingredientsText = ingredientsText,
            parsedIngredientTokens = ProductAnalyzer.tokenizeIngredients(ingredientsText),
            allergensTags = allergens,
            additiveCodes = matched.map { it.code },
            isBeverage = isBeverage,
            isWater = isWater,
            nutriments = nutrimentsDomain,
            nutriScore = nutri,
            nova = nova,
            matchedAdditives = matched,
            personalizedAlerts = ProductAnalyzer.buildAlerts(
                ingredientsText, allergens, matched, nutri.grade, nutrimentsDomain.sugarsG, nutrimentsDomain.saltG, profile
            ),
            isFavorite = isFavorite,
            scannedAt = scannedAt,
            isFromOcr = isFromOcr
        )
    }
}
