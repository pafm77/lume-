package com.example

import com.example.domain.model.Additive
import com.example.domain.model.AlertKind
import com.example.domain.model.AppLanguage
import com.example.domain.model.DoseInfo
import com.example.domain.model.NutriScoreGrade
import com.example.domain.model.NutrimentsPer100g
import com.example.domain.model.ScoreSource
import com.example.domain.model.UserProfile
import com.example.domain.scoring.NovaEstimator
import com.example.domain.scoring.NutriScore2023Calculator
import com.example.domain.scoring.ProductAnalyzer
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class LumeScoringTest {

    @Test
    fun water_beverage_always_gets_nutriscore_A() {
        val result = NutriScore2023Calculator.calculate(
            nutriments = NutrimentsPer100g(energyKj = 0.0, sugarsG = 0.0, saturatedFatG = 0.0, saltG = 0.0),
            isBeverage = true,
            isWater = true
        )
        assertEquals(NutriScoreGrade.A, result.grade)
        assertEquals(ScoreSource.CALCULATED, result.source)
    }

    @Test
    fun beverage_with_sweeteners_cannot_get_A_and_receives_penalty() {
        val result = NutriScore2023Calculator.calculate(
            nutriments = NutrimentsPer100g(
                energyKj = 1.0,
                sugarsG = 0.0,
                saturatedFatG = 0.0,
                saltG = 0.01,
                hasSweeteners = true
            ),
            isBeverage = true,
            isWater = false
        )
        assertEquals(4, result.negativePoints)
        assertEquals(NutriScoreGrade.C, result.grade)
    }

    @Test
    fun sugary_soda_gets_nutriscore_E() {
        val result = NutriScore2023Calculator.calculate(
            nutriments = NutrimentsPer100g(
                energyKj = 180.0,
                sugarsG = 10.6,
                saturatedFatG = 0.0,
                saltG = 0.0
            ),
            isBeverage = true,
            isWater = false
        )
        assertEquals(NutriScoreGrade.E, result.grade)
    }

    @Test
    fun high_sugar_ultra_processed_food_excludes_protein_when_negative_ge_11() {
        val result = NutriScore2023Calculator.calculate(
            nutriments = NutrimentsPer100g(
                energyKj = 2252.0,
                sugarsG = 56.3,
                saturatedFatG = 10.6,
                saltG = 0.107,
                fiberG = 3.4,
                proteinG = 6.3
            ),
            isBeverage = false,
            isWater = false
        )
        assertEquals(NutriScoreGrade.E, result.grade)
        assertTrue(result.negativePoints >= 11)
        val proteinComp = result.components.first { it.key == "protein" }
        assertEquals(0, proteinComp.points)
    }

    @Test
    fun plain_whole_food_estimates_nova_1() {
        val result = NovaEstimator.estimateFromIngredients("Aveia integral", emptyList())
        assertEquals(1, result.group)
        assertEquals(ScoreSource.ESTIMATED, result.source)
    }

    @Test
    fun food_with_salt_estimates_nova_3() {
        val result = NovaEstimator.estimateFromIngredients("Grão-de-bico, água, sal", emptyList())
        assertEquals(3, result.group)
        assertEquals(ScoreSource.ESTIMATED, result.source)
    }

    @Test
    fun food_with_emulsifier_and_flavoring_estimates_nova_4_with_triggers() {
        val result = NovaEstimator.estimateFromIngredients(
            "Açúcar, óleo de palma, lecitina de soja, aroma artificial",
            emptyList()
        )
        assertEquals(4, result.group)
        assertEquals(ScoreSource.ESTIMATED, result.source)
        assertTrue(result.triggerIngredients.isNotEmpty())
    }

    @Test
    fun missing_nutrition_returns_unavailable() {
        val result = NutriScore2023Calculator.calculate(NutrimentsPer100g(), isBeverage = false, isWater = false)
        assertEquals(NutriScoreGrade.UNKNOWN, result.grade)
        assertEquals(ScoreSource.UNAVAILABLE, result.source)
    }

    @Test
    fun product_analyzer_triggers_kids_and_pregnancy_and_allergen_alerts() {
        val e102 = Additive(
            code = "E102",
            namePt = "Tartrazina",
            nameEn = "Tartrazine",
            aliases = listOf("tartrazina"),
            categoryPt = "Corante",
            categoryEn = "Dye",
            status = "CAUTION",
            summaryPt = "Resumo",
            summaryEn = "Summary",
            kidsSummaryPt = "Kids",
            kidsSummaryEn = "Kids",
            benefitsPt = "None",
            benefitsEn = "None",
            risksPt = "Risk",
            risksEn = "Risk",
            hazardVsRiskPt = "HvsR",
            hazardVsRiskEn = "HvsR",
            dose = DoseInfo(7.5, "7.5", "7.5", "Note", "Note", "EFSA", 2009),
            kidsWarningPt = "Southampton 6",
            kidsWarningEn = "Southampton 6",
            pregnancyWarningPt = null,
            pregnancyWarningEn = null,
            isSouthamptonSix = true,
            isSweetener = false,
            isUltraProcessingMarker = true,
            regulationNote = "EC 1333/2008",
            studies = emptyList(),
            officialSources = listOf("EFSA")
        )
        val profile = UserProfile(
            allergies = setOf("milk"),
            kidsMode = true,
            pregnancyMode = true,
            language = AppLanguage.PT
        )
        val alerts = ProductAnalyzer.buildAlerts(
            ingredientsText = "Leite em pó, açúcar, cafeína, E102",
            allergensTags = listOf("en:milk"),
            matchedAdditives = listOf(e102),
            nutriScoreGrade = NutriScoreGrade.E,
            sugarsPer100 = 22.0,
            saltPer100 = 0.2,
            profile = profile
        )
        assertTrue(alerts.any { it.kind == AlertKind.ALLERGEN })
        assertTrue(alerts.any { it.kind == AlertKind.KIDS && it.id == "kids_E102" })
        assertTrue(alerts.any { it.kind == AlertKind.KIDS && it.id == "kids_sugar" })
        assertTrue(alerts.any { it.kind == AlertKind.PREGNANCY && it.id == "preg_caffeine" })
    }
}
