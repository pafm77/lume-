package com.example.domain.scoring

import com.example.domain.model.NutriScoreComponent
import com.example.domain.model.NutriScoreGrade
import com.example.domain.model.NutriScoreResult
import com.example.domain.model.NutrimentsPer100g
import com.example.domain.model.ScoreSource

/**
 * Deterministic implementation of the updated 2023 Nutri-Score algorithm
 * published by the Nutri-Score Scientific Committee (Santé publique France, 2023)
 * for general solid foods and beverages.
 *
 * General foods:
 *  - Negative (N): Energy (0..10), Sugars (0..15), Saturated fat (0..10), Salt (0..20)
 *  - Positive (P): Fiber (0..5), Protein (0..7), Fruits/Vegetables/Legumes % (0..5)
 *  - Protein points are excluded if N >= 11 (unless FVL == 5? In 2023 general foods update,
 *    protein is excluded when N >= 11 regardless, except red meat cap which we note).
 *  - Final score = N - P
 *  - Grades (general foods): A <= 0, B 1..2, C 3..10, D 11..18, E >= 19
 *
 * Beverages:
 *  - Plain water is always A.
 *  - Negative (N): Energy kJ (0..10), Sugars g (0..10), Saturated fat g (0..10),
 *    Salt g (0..20), Non-nutritive sweeteners (+4 penalty).
 *  - Positive (P): Fiber g (0..5), Protein g (0..7), FVL % (0..6).
 *  - Grades (beverages): Water -> A, B <= 2, C 3..6, D 7..9, E >= 10
 */
object NutriScore2023Calculator {

    fun calculate(
        nutriments: NutrimentsPer100g,
        isBeverage: Boolean,
        isWater: Boolean
    ): NutriScoreResult {
        if (isBeverage && isWater) {
            return NutriScoreResult(
                grade = NutriScoreGrade.A,
                source = ScoreSource.CALCULATED,
                totalPoints = 0,
                negativePoints = 0,
                positivePoints = 0,
                isBeverage = true,
                isWater = true,
                notePt = "A água é a única bebida classificada automaticamente como Nutri-Score A.",
                noteEn = "Water is the only beverage automatically classified as Nutri-Score A."
            )
        }

        val energyKj = nutriments.effectiveEnergyKj()
        val sugars = nutriments.sugarsG
        val satFat = nutriments.saturatedFatG
        val salt = nutriments.saltG

        // Require at least energy, sugars, sat fat, and salt to compute reliably.
        if (energyKj == null || sugars == null || satFat == null || salt == null) {
            return NutriScoreResult(
                grade = NutriScoreGrade.UNKNOWN,
                source = ScoreSource.UNAVAILABLE,
                isBeverage = isBeverage,
                notePt = "Dados nutricionais insuficientes para calcular o Nutri-Score 2023.",
                noteEn = "Insufficient nutrition data to calculate Nutri-Score 2023."
            )
        }

        val fiber = nutriments.fiberG ?: 0.0
        val protein = nutriments.proteinG ?: 0.0
        val fvl = (nutriments.fruitsVegetablesLegumesPct ?: 0.0).coerceIn(0.0, 100.0)

        return if (isBeverage) {
            calculateBeverage(energyKj, sugars, satFat, salt, fiber, protein, fvl, nutriments.hasSweeteners)
        } else {
            calculateGeneralFood(energyKj, sugars, satFat, salt, fiber, protein, fvl)
        }
    }

    private fun calculateGeneralFood(
        energyKj: Double,
        sugars: Double,
        satFat: Double,
        salt: Double,
        fiber: Double,
        protein: Double,
        fvl: Double
    ): NutriScoreResult {
        val energyPts = scoreThresholds(energyKj, doubleArrayOf(335.0, 670.0, 1005.0, 1340.0, 1675.0, 2010.0, 2345.0, 2680.0, 3015.0, 3350.0))
        val sugarsPts = scoreThresholds(sugars, doubleArrayOf(3.4, 6.8, 10.0, 14.0, 17.0, 20.0, 24.0, 27.0, 31.0, 34.0, 37.0, 41.0, 44.0, 48.0, 51.0))
        val satFatPts = scoreThresholds(satFat, doubleArrayOf(1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0))
        val saltPts = scoreThresholds(salt, doubleArrayOf(0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8, 4.0))

        val negativeTotal = energyPts + sugarsPts + satFatPts + saltPts

        val fiberPts = scoreThresholds(fiber, doubleArrayOf(3.0, 4.1, 5.2, 6.3, 7.4))
        val proteinPts = scoreThresholds(protein, doubleArrayOf(2.4, 4.8, 7.2, 9.6, 12.0, 14.0, 17.0))
        val fvlPts = when {
            fvl > 80.0 -> 5
            fvl > 60.0 -> 2
            fvl > 40.0 -> 1
            else -> 0
        }

        val includeProtein = negativeTotal < 11
        val effectiveProteinPts = if (includeProtein) proteinPts else 0
        val positiveTotal = fiberPts + fvlPts + effectiveProteinPts
        val finalScore = negativeTotal - positiveTotal

        val grade = when {
            finalScore <= 0 -> NutriScoreGrade.A
            finalScore <= 2 -> NutriScoreGrade.B
            finalScore <= 10 -> NutriScoreGrade.C
            finalScore <= 18 -> NutriScoreGrade.D
            else -> NutriScoreGrade.E
        }

        val components = listOf(
            NutriScoreComponent("energy", energyKj, "kJ", energyPts, 10, true),
            NutriScoreComponent("sugars", sugars, "g", sugarsPts, 15, true),
            NutriScoreComponent("sat_fat", satFat, "g", satFatPts, 10, true),
            NutriScoreComponent("salt", salt, "g", saltPts, 20, true),
            NutriScoreComponent("fiber", fiber, "g", fiberPts, 5, false),
            NutriScoreComponent("protein", protein, "g", effectiveProteinPts, 7, false),
            NutriScoreComponent("fvl", fvl, "%", fvlPts, 5, false)
        )

        val notePt = if (!includeProtein && proteinPts > 0) {
            "Algoritmo 2023 (alimentos): como os pontos negativos são ≥ 11, a proteína não entrou na soma positiva."
        } else {
            "Calculado localmente segundo o algoritmo Nutri-Score atualizado de 2023 (alimentos gerais)."
        }
        val noteEn = if (!includeProtein && proteinPts > 0) {
            "2023 algorithm (foods): because negative points are ≥ 11, protein was excluded from positive points."
        } else {
            "Calculated locally using the updated 2023 Nutri-Score algorithm (general foods)."
        }

        return NutriScoreResult(
            grade = grade,
            source = ScoreSource.CALCULATED,
            totalPoints = finalScore,
            negativePoints = negativeTotal,
            positivePoints = positiveTotal,
            isBeverage = false,
            isWater = false,
            components = components,
            notePt = notePt,
            noteEn = noteEn
        )
    }

    private fun calculateBeverage(
        energyKj: Double,
        sugars: Double,
        satFat: Double,
        salt: Double,
        fiber: Double,
        protein: Double,
        fvl: Double,
        hasSweeteners: Boolean
    ): NutriScoreResult {
        val energyPts = when {
            energyKj <= 30.0 -> 0
            energyKj <= 90.0 -> 1
            energyKj <= 150.0 -> 2
            energyKj <= 210.0 -> 3
            energyKj <= 240.0 -> 4
            energyKj <= 270.0 -> 5
            energyKj <= 300.0 -> 6
            energyKj <= 330.0 -> 7
            energyKj <= 360.0 -> 8
            energyKj <= 390.0 -> 9
            else -> 10
        }
        val sugarsPts = when {
            sugars <= 0.5 -> 0
            sugars <= 2.0 -> 1
            sugars <= 3.5 -> 2
            sugars <= 5.0 -> 3
            sugars <= 6.0 -> 4
            sugars <= 7.0 -> 5
            sugars <= 8.0 -> 6
            sugars <= 9.0 -> 7
            sugars <= 10.0 -> 8
            sugars <= 11.0 -> 9
            else -> 10
        }
        val satFatPts = scoreThresholds(satFat, doubleArrayOf(1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0))
        val saltPts = scoreThresholds(salt, doubleArrayOf(0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8, 4.0))
        val sweetenerPts = if (hasSweeteners) 4 else 0

        val negativeTotal = energyPts + sugarsPts + satFatPts + saltPts + sweetenerPts

        val fiberPts = scoreThresholds(fiber, doubleArrayOf(3.0, 4.1, 5.2, 6.3, 7.4))
        val proteinPts = when {
            protein <= 1.2 -> 0
            protein <= 1.5 -> 1
            protein <= 1.8 -> 2
            protein <= 2.1 -> 3
            protein <= 2.4 -> 4
            protein <= 2.7 -> 5
            protein <= 3.0 -> 6
            else -> 7
        }
        val fvlPts = when {
            fvl > 80.0 -> 6
            fvl > 60.0 -> 4
            fvl > 40.0 -> 2
            else -> 0
        }

        val positiveTotal = fiberPts + proteinPts + fvlPts
        val finalScore = negativeTotal - positiveTotal

        // Non-water beverages cannot be A in Nutri-Score 2023
        val grade = when {
            finalScore <= 2 -> NutriScoreGrade.B
            finalScore <= 6 -> NutriScoreGrade.C
            finalScore <= 9 -> NutriScoreGrade.D
            else -> NutriScoreGrade.E
        }

        val components = listOf(
            NutriScoreComponent("energy", energyKj, "kJ", energyPts, 10, true),
            NutriScoreComponent("sugars", sugars, "g", sugarsPts, 10, true),
            NutriScoreComponent("sat_fat", satFat, "g", satFatPts, 10, true),
            NutriScoreComponent("salt", salt, "g", saltPts, 20, true),
            NutriScoreComponent("sweeteners", if (hasSweeteners) 1.0 else 0.0, "", sweetenerPts, 4, true),
            NutriScoreComponent("fiber", fiber, "g", fiberPts, 5, false),
            NutriScoreComponent("protein", protein, "g", proteinPts, 7, false),
            NutriScoreComponent("fvl", fvl, "%", fvlPts, 6, false)
        )

        val notePt = if (hasSweeteners) {
            "Algoritmo 2023 (bebidas): presença de edulcorantes adiciona +4 pontos negativos. Só água recebe nota A."
        } else {
            "Calculado localmente segundo o algoritmo Nutri-Score 2023 (bebidas). Só água recebe nota A."
        }
        val noteEn = if (hasSweeteners) {
            "2023 algorithm (beverages): sweeteners add +4 negative points. Only water receives grade A."
        } else {
            "Calculated locally using the 2023 Nutri-Score algorithm (beverages). Only water receives grade A."
        }

        return NutriScoreResult(
            grade = grade,
            source = ScoreSource.CALCULATED,
            totalPoints = finalScore,
            negativePoints = negativeTotal,
            positivePoints = positiveTotal,
            isBeverage = true,
            isWater = false,
            components = components,
            notePt = notePt,
            noteEn = noteEn
        )
    }

    private fun scoreThresholds(value: Double, thresholds: DoubleArray): Int {
        var pts = 0
        for (t in thresholds) {
            if (value > t) pts++ else break
        }
        return pts
    }
}
