package com.example.domain.model

enum class NutriScoreGrade(val letter: String) {
    A("A"), B("B"), C("C"), D("D"), E("E"), UNKNOWN("?");

    fun rank(): Int = when (this) {
        A -> 1; B -> 2; C -> 3; D -> 4; E -> 5; UNKNOWN -> 6
    }

    companion object {
        fun fromString(value: String?): NutriScoreGrade = when (value?.trim()?.uppercase()) {
            "A" -> A; "B" -> B; "C" -> C; "D" -> D; "E" -> E
            else -> UNKNOWN
        }
    }
}

enum class ScoreSource {
    OPEN_FOOD_FACTS,
    CALCULATED,
    ESTIMATED,
    UNAVAILABLE
}

data class NutriScoreComponent(
    val key: String, // energy, sugars, sat_fat, salt, sweeteners, fiber, protein, fvl
    val valuePer100: Double,
    val unit: String,
    val points: Int,
    val maxPoints: Int,
    val isNegative: Boolean
)

data class NutriScoreResult(
    val grade: NutriScoreGrade,
    val source: ScoreSource,
    val totalPoints: Int? = null,
    val negativePoints: Int = 0,
    val positivePoints: Int = 0,
    val isBeverage: Boolean = false,
    val isWater: Boolean = false,
    val components: List<NutriScoreComponent> = emptyList(),
    val notePt: String = "",
    val noteEn: String = ""
)

data class NovaResult(
    val group: Int?, // 1..4 or null if unknown
    val source: ScoreSource,
    val triggerIngredients: List<String> = emptyList(),
    val notePt: String = "",
    val noteEn: String = ""
)

data class NutrimentsPer100g(
    val energyKj: Double? = null,
    val energyKcal: Double? = null,
    val fatG: Double? = null,
    val saturatedFatG: Double? = null,
    val carbsG: Double? = null,
    val sugarsG: Double? = null,
    val fiberG: Double? = null,
    val proteinG: Double? = null,
    val saltG: Double? = null,
    val fruitsVegetablesLegumesPct: Double? = null,
    val hasSweeteners: Boolean = false
) {
    fun effectiveEnergyKj(): Double? = energyKj ?: energyKcal?.times(4.184)
}

data class PersonalizedAlert(
    val id: String,
    val kind: AlertKind,
    val titlePt: String,
    val titleEn: String,
    val messagePt: String,
    val messageEn: String,
    val source: String
) {
    fun title(lang: AppLanguage): String = if (lang == AppLanguage.EN) titleEn else titlePt
    fun message(lang: AppLanguage): String = if (lang == AppLanguage.EN) messageEn else messagePt
}

enum class AlertKind {
    ALLERGEN,
    INTOLERANCE,
    DIET,
    KIDS,
    PREGNANCY,
    ADDITIVE
}

data class FoodProduct(
    val barcode: String,
    val name: String,
    val brand: String,
    val imageUrl: String?,
    val categoryTag: String?,
    val categoryName: String?,
    val quantity: String?,
    val ingredientsText: String,
    val parsedIngredientTokens: List<String>,
    val allergensTags: List<String>,
    val additiveCodes: List<String>,
    val isBeverage: Boolean,
    val isWater: Boolean,
    val nutriments: NutrimentsPer100g,
    val nutriScore: NutriScoreResult,
    val nova: NovaResult,
    val matchedAdditives: List<Additive>,
    val personalizedAlerts: List<PersonalizedAlert>,
    val isFavorite: Boolean = false,
    val scannedAt: Long = System.currentTimeMillis(),
    val isFromOcr: Boolean = false
)
