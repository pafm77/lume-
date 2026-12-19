package com.example.domain.model

import com.squareup.moshi.JsonClass

@JsonClass(generateAdapter = true)
data class LocalizedText(
    val pt: String,
    val en: String
) {
    fun get(lang: AppLanguage): String = if (lang == AppLanguage.EN) en else pt
}

enum class AppLanguage(val code: String, val label: String) {
    PT("pt", "Português (PT)"),
    EN("en", "English")
}

enum class ThemeMode {
    SYSTEM,
    LIGHT,
    DARK
}

enum class AdditiveStatus {
    BENEFICIAL,
    NEUTRAL,
    CAUTION
}

enum class EvidenceLevel {
    STRONG,
    MODERATE,
    WEAK
}

@JsonClass(generateAdapter = true)
data class ScientificStudy(
    val title: String,
    val year: Int,
    val typePt: String,
    val typeEn: String,
    val source: String,
    val url: String,
    val evidenceLevel: String // STRONG, MODERATE, WEAK
) {
    fun parsedEvidence(): EvidenceLevel = runCatching {
        EvidenceLevel.valueOf(evidenceLevel.uppercase())
    }.getOrDefault(EvidenceLevel.MODERATE)
}

@JsonClass(generateAdapter = true)
data class DoseInfo(
    val adiMgPerKg: Double?, // null means "not specified" (quantum satis)
    val adiTextPt: String,
    val adiTextEn: String,
    val thresholdNotePt: String,
    val thresholdNoteEn: String,
    val source: String,
    val reviewYear: Int
)

@JsonClass(generateAdapter = true)
data class Additive(
    val code: String, // e.g., "E330" or "CAFFEINE"
    val namePt: String,
    val nameEn: String,
    val aliases: List<String>,
    val categoryPt: String,
    val categoryEn: String,
    val status: String, // BENEFICIAL, NEUTRAL, CAUTION
    val summaryPt: String,
    val summaryEn: String,
    val kidsSummaryPt: String,
    val kidsSummaryEn: String,
    val benefitsPt: String,
    val benefitsEn: String,
    val risksPt: String,
    val risksEn: String,
    val hazardVsRiskPt: String,
    val hazardVsRiskEn: String,
    val dose: DoseInfo,
    val kidsWarningPt: String? = null,
    val kidsWarningEn: String? = null,
    val pregnancyWarningPt: String? = null,
    val pregnancyWarningEn: String? = null,
    val isSouthamptonSix: Boolean = false,
    val isSweetener: Boolean = false,
    val isUltraProcessingMarker: Boolean = false,
    val regulationNote: String,
    val studies: List<ScientificStudy>,
    val officialSources: List<String>
) {
    fun parsedStatus(): AdditiveStatus = runCatching {
        AdditiveStatus.valueOf(status.uppercase())
    }.getOrDefault(AdditiveStatus.NEUTRAL)

    fun displayName(lang: AppLanguage): String = if (lang == AppLanguage.EN) nameEn else namePt
    fun displayCategory(lang: AppLanguage): String = if (lang == AppLanguage.EN) categoryEn else categoryPt
    fun displaySummary(lang: AppLanguage, kidsMode: Boolean): String = when {
        kidsMode && lang == AppLanguage.EN -> kidsSummaryEn
        kidsMode -> kidsSummaryPt
        lang == AppLanguage.EN -> summaryEn
        else -> summaryPt
    }
    fun displayBenefits(lang: AppLanguage): String = if (lang == AppLanguage.EN) benefitsEn else benefitsPt
    fun displayRisks(lang: AppLanguage): String = if (lang == AppLanguage.EN) risksEn else risksPt
    fun displayHazardVsRisk(lang: AppLanguage): String = if (lang == AppLanguage.EN) hazardVsRiskEn else hazardVsRiskPt
    fun displayKidsWarning(lang: AppLanguage): String? = if (lang == AppLanguage.EN) kidsWarningEn else kidsWarningPt
    fun displayPregnancyWarning(lang: AppLanguage): String? = if (lang == AppLanguage.EN) pregnancyWarningEn else pregnancyWarningPt
}

@JsonClass(generateAdapter = true)
data class AdditivesDatabase(
    val version: String,
    val lastUpdated: String,
    val additives: List<Additive>
)
