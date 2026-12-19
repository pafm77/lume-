package com.example.domain.scoring

import com.example.domain.model.Additive
import com.example.domain.model.AlertKind
import com.example.domain.model.AppLanguage
import com.example.domain.model.FoodProduct
import com.example.domain.model.NovaResult
import com.example.domain.model.NutriScoreGrade
import com.example.domain.model.PersonalizedAlert
import com.example.domain.model.ProfileOptions
import com.example.domain.model.UserProfile
import java.text.Normalizer

object ProductAnalyzer {

    fun matchAdditives(
        ingredientsText: String,
        openFoodFactsAdditiveTags: List<String>,
        database: List<Additive>
    ): List<Additive> {
        val normalizedIngredients = normalize(ingredientsText)
        val normalizedTags = openFoodFactsAdditiveTags.map {
            it.substringAfter(":").replace("-", "").uppercase()
        }.toSet()

        // Find explicit E-codes in ingredients text
        val textCodes = Regex("\\be\\s?([1-9]\\d{2}[a-z]?)\\b", RegexOption.IGNORE_CASE)
            .findAll(ingredientsText)
            .map { "E${it.groupValues[1].uppercase()}" }
            .toSet()

        return database.filter { additive ->
            val codeUpper = additive.code.uppercase()
            if (codeUpper in normalizedTags || codeUpper in textCodes) return@filter true
            additive.aliases.any { alias ->
                val clean = normalize(alias)
                clean.length >= 4 && containsWord(normalizedIngredients, clean)
            }
        }
    }

    fun buildAlerts(
        ingredientsText: String,
        allergensTags: List<String>,
        matchedAdditives: List<Additive>,
        nutriScoreGrade: NutriScoreGrade,
        sugarsPer100: Double?,
        saltPer100: Double?,
        profile: UserProfile
    ): List<PersonalizedAlert> {
        val alerts = mutableListOf<PersonalizedAlert>()
        val searchCorpus = normalize(
            ingredientsText + " " +
                allergensTags.joinToString(" ") { it.substringAfter(":") } + " " +
                matchedAdditives.joinToString(" ") { "${it.code} ${it.namePt} ${it.nameEn}" }
        )

        // 1. Allergies
        ProfileOptions.allergies.filter { it.id in profile.allergies }.forEach { opt ->
            val hit = opt.keywords.firstOrNull { kw -> containsWord(searchCorpus, normalize(kw)) }
            if (hit != null) {
                alerts += PersonalizedAlert(
                    id = "allergy_${opt.id}",
                    kind = AlertKind.ALLERGEN,
                    titlePt = "Possível alergénio: ${opt.labelPt}",
                    titleEn = "Possible allergen: ${opt.labelEn}",
                    messagePt = "Detetámos referência a \"${hit}\" no rótulo/dados. Confirma sempre a embalagem física.",
                    messageEn = "Detected reference to \"${hit}\" in label/data. Always double-check the physical package.",
                    source = "Regulamento (UE) 1169/2011"
                )
            }
        }

        // 2. Intolerances
        ProfileOptions.intolerances.filter { it.id in profile.intolerances }.forEach { opt ->
            val hit = opt.keywords.firstOrNull { kw -> containsWord(searchCorpus, normalize(kw)) }
            if (hit != null) {
                alerts += PersonalizedAlert(
                    id = "intol_${opt.id}",
                    kind = AlertKind.INTOLERANCE,
                    titlePt = "Atenção à intolerância: ${opt.labelPt}",
                    titleEn = "Intolerance alert: ${opt.labelEn}",
                    messagePt = "Contém possível fonte de ${opt.labelPt.lowercase()} (\"${hit}\").",
                    messageEn = "Contains possible source of ${opt.labelEn.lowercase()} (\"${hit}\").",
                    source = "Perfil local"
                )
            }
        }

        // 3. Diets
        ProfileOptions.diets.filter { it.id in profile.diets }.forEach { opt ->
            val hit = opt.keywords.firstOrNull { kw -> containsWord(searchCorpus, normalize(kw)) }
            if (hit != null) {
                alerts += PersonalizedAlert(
                    id = "diet_${opt.id}",
                    kind = AlertKind.DIET,
                    titlePt = "Pode não cumprir dieta: ${opt.labelPt}",
                    titleEn = "May not match diet: ${opt.labelEn}",
                    messagePt = "Identificámos \"${hit}\". Verifica a origem exata na embalagem.",
                    messageEn = "Identified \"${hit}\". Check exact origin on the package.",
                    source = "Perfil local"
                )
            }
        }

        // 4. Kids Mode alerts
        if (profile.kidsMode) {
            matchedAdditives.forEach { additive ->
                val warningPt = additive.kidsWarningPt
                val warningEn = additive.kidsWarningEn
                if (!warningPt.isNullOrBlank() && !warningEn.isNullOrBlank()) {
                    alerts += PersonalizedAlert(
                        id = "kids_${additive.code}",
                        kind = AlertKind.KIDS,
                        titlePt = "Modo crianças — ${additive.code} ${additive.namePt}",
                        titleEn = "Kids mode — ${additive.code} ${additive.nameEn}",
                        messagePt = warningPt,
                        messageEn = warningEn,
                        source = additive.officialSources.firstOrNull() ?: "EFSA / DGS"
                    )
                }
            }
            if ((sugarsPer100 ?: 0.0) >= 15.0) {
                alerts += PersonalizedAlert(
                    id = "kids_sugar",
                    kind = AlertKind.KIDS,
                    titlePt = "Açúcar elevado para crianças",
                    titleEn = "High sugar for children",
                    messagePt = "${String.format("%.1f", sugarsPer100)} g de açúcares por 100 g/ml. A OMS recomenda limitar açúcares livres em crianças.",
                    messageEn = "${String.format("%.1f", sugarsPer100)} g sugars per 100 g/ml. WHO recommends limiting free sugars in children.",
                    source = "OMS / DGS"
                )
            }
            if ((saltPer100 ?: 0.0) >= 1.5) {
                alerts += PersonalizedAlert(
                    id = "kids_salt",
                    kind = AlertKind.KIDS,
                    titlePt = "Sal elevado para crianças",
                    titleEn = "High salt for children",
                    messagePt = "${String.format("%.2f", saltPer100)} g de sal por 100 g/ml. A DGS recomenda moderar o sódio na infância.",
                    messageEn = "${String.format("%.2f", saltPer100)} g salt per 100 g/ml. DGS recommends moderating sodium in childhood.",
                    source = "DGS"
                )
            }
        }

        // 5. Pregnancy & Breastfeeding Mode alerts
        if (profile.pregnancyMode) {
            matchedAdditives.forEach { additive ->
                val warningPt = additive.pregnancyWarningPt
                val warningEn = additive.pregnancyWarningEn
                if (!warningPt.isNullOrBlank() && !warningEn.isNullOrBlank()) {
                    alerts += PersonalizedAlert(
                        id = "preg_${additive.code}",
                        kind = AlertKind.PREGNANCY,
                        titlePt = "Gravidez/Amamentação — ${additive.code} ${additive.namePt}",
                        titleEn = "Pregnancy/Breastfeeding — ${additive.code} ${additive.nameEn}",
                        messagePt = warningPt,
                        messageEn = warningEn,
                        source = "DGS / EFSA"
                    )
                }
            }
            if (containsWord(searchCorpus, "cafeina") || containsWord(searchCorpus, "caffeine") || containsWord(searchCorpus, "cafe") || containsWord(searchCorpus, "guarana")) {
                alerts += PersonalizedAlert(
                    id = "preg_caffeine",
                    kind = AlertKind.PREGNANCY,
                    titlePt = "Possível presença de cafeína",
                    titleEn = "Possible caffeine content",
                    messagePt = "Na gravidez e amamentação, a EFSA (2015) indica um limite seguro de até 200 mg/dia de cafeína de todas as fontes.",
                    messageEn = "During pregnancy and breastfeeding, EFSA (2015) advises keeping total caffeine intake up to 200 mg/day.",
                    source = "EFSA (2015) / DGS"
                )
            }
            if (containsWord(searchCorpus, "nao pasteuriz") || containsWord(searchCorpus, "unpasteur") || containsWord(searchCorpus, "leite cru") || containsWord(searchCorpus, "raw milk")) {
                alerts += PersonalizedAlert(
                    id = "preg_unpasteurized",
                    kind = AlertKind.PREGNANCY,
                    titlePt = "Possível produto não pasteurizado",
                    titleEn = "Possible unpasteurized product",
                    messagePt = "A DGS aconselha evitar leite e queijos não pasteurizados durante a gravidez devido ao risco de listeriose.",
                    messageEn = "DGS advises avoiding unpasteurized milk and cheese during pregnancy due to Listeria risk.",
                    source = "DGS"
                )
            }
            if (containsWord(searchCorpus, "alcool") || containsWord(searchCorpus, "alcohol") || containsWord(searchCorpus, "vinho") || containsWord(searchCorpus, "cerveja")) {
                alerts += PersonalizedAlert(
                    id = "preg_alcohol",
                    kind = AlertKind.PREGNANCY,
                    titlePt = "Referência a álcool",
                    titleEn = "Alcohol reference",
                    messagePt = "Não existe quantidade segura de álcool na gravidez (DGS / OMS).",
                    messageEn = "There is no safe amount of alcohol during pregnancy (DGS / WHO).",
                    source = "DGS / OMS"
                )
            }
        }

        return alerts
    }

    /**
     * Plain-language explanation of Nutri-Score + NOVA side by side.
     * Deliberately NEVER invents an opaque global score.
     */
    fun combinedSummarySentence(
        nutriScore: NutriScoreGrade,
        nova: NovaResult,
        lang: AppLanguage
    ): String {
        val goodNutri = nutriScore == NutriScoreGrade.A || nutriScore == NutriScoreGrade.B
        val midNutri = nutriScore == NutriScoreGrade.C
        val poorNutri = nutriScore == NutriScoreGrade.D || nutriScore == NutriScoreGrade.E
        val novaG = nova.group

        return if (lang == AppLanguage.EN) {
            when {
                goodNutri && novaG in 1..2 -> "Strong nutritional profile and minimally processed — great everyday choice."
                goodNutri && novaG == 3 -> "Good nutritional score with moderate processing — solid regular option."
                goodNutri && novaG == 4 -> "Good nutritional score, but ultra-processed — check the ingredients list."
                midNutri && novaG in 1..3 -> "Balanced nutritional profile with low to moderate processing."
                midNutri && novaG == 4 -> "Average nutritional score and ultra-processed — best enjoyed occasionally."
                poorNutri && novaG in 1..2 -> "Traditional ingredient high in calories, fat, or sugar — enjoy in small portions."
                poorNutri && novaG == 3 -> "Less favorable nutritional profile and processed — consume in moderation."
                poorNutri && novaG == 4 -> "Less favorable nutritional profile and ultra-processed — limit to occasional treats."
                nutriScore != NutriScoreGrade.UNKNOWN -> "Nutri-Score ${nutriScore.letter} available; add ingredients via OCR to estimate NOVA."
                novaG != null -> "Estimated NOVA $novaG; nutrition table needed to calculate Nutri-Score 2023."
                else -> "Incomplete data on Open Food Facts — scan the ingredients list or contribute photos."
            }
        } else {
            when {
                goodNutri && novaG in 1..2 -> "Boa nota nutricional e pouco processado — ótima escolha para o dia a dia."
                goodNutri && novaG == 3 -> "Boa nota nutricional com processamento moderado — boa opção regular."
                goodNutri && novaG == 4 -> "Boa nota nutricional, mas muito processado — vale a pena espreitar os ingredientes."
                midNutri && novaG in 1..3 -> "Nota nutricional intermédia com processamento baixo a moderado."
                midNutri && novaG == 4 -> "Nota nutricional intermédia e ultraprocessado — preferir consumo ocasional."
                poorNutri && novaG in 1..2 -> "Ingrediente pouco processado mas denso em gordura, sal ou açúcar — usar com moderação."
                poorNutri && novaG == 3 -> "Perfil nutricional menos favorável e processado — consumir com moderação."
                poorNutri && novaG == 4 -> "Perfil nutricional menos favorável e ultraprocessado — reservar para ocasiões especiais."
                nutriScore != NutriScoreGrade.UNKNOWN -> "Nutri-Score ${nutriScore.letter} disponível; lê os ingredientes por OCR para estimar a NOVA."
                novaG != null -> "NOVA $novaG estimada; falta tabela nutricional para calcular o Nutri-Score 2023."
                else -> "Dados incompletos no Open Food Facts — usa o OCR ou contribui com fotos do rótulo."
            }
        }
    }

    fun tokenizeIngredients(text: String): List<String> =
        text.split(",", ";")
            .map { it.trim().trimEnd('.') }
            .filter { it.isNotEmpty() }

    private fun normalize(input: String): String =
        Normalizer.normalize(input.lowercase(), Normalizer.Form.NFD)
            .replace(Regex("\\p{InCombiningDiacriticalMarks}+"), "")

    private fun containsWord(text: String, term: String): Boolean {
        val pattern = Regex("(?<![a-z0-9])${Regex.escape(term)}(?![a-z0-9])")
        return pattern.containsMatchIn(text)
    }

    fun refreshAlerts(product: FoodProduct, profile: UserProfile): FoodProduct =
        product.copy(
            personalizedAlerts = buildAlerts(
                ingredientsText = product.ingredientsText,
                allergensTags = product.allergensTags,
                matchedAdditives = product.matchedAdditives,
                nutriScoreGrade = product.nutriScore.grade,
                sugarsPer100 = product.nutriments.sugarsG,
                saltPer100 = product.nutriments.saltG,
                profile = profile
            )
        )
}
