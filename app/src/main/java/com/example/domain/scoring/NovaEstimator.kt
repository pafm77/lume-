package com.example.domain.scoring

import com.example.domain.model.Additive
import com.example.domain.model.NovaResult
import com.example.domain.model.ScoreSource
import java.text.Normalizer

/**
 * Transparent local NOVA classifier (Groups 1..4) based on FAO criteria.
 * When Open Food Facts does not supply NOVA (or when scanning via OCR),
 * this estimator flags the result as ESTIMATED and lists the exact
 * marker ingredients that triggered the classification.
 */
object NovaEstimator {

    private val nova4Markers = listOf(
        "aroma", "aromas", "flavour", "flavor", "flavoring",
        "emulsionante", "emulsifier", "lecitina", "lecithin",
        "corante", "colour", "colorant", "tartrazina",
        "edulcorante", "adoçante", "adocante", "sweetener",
        "aspartamo", "aspartame", "sucralose", "acessulfame", "acesulfame", "stevia", "estevia",
        "xarope de glicose", "glucose syrup", "xarope de frutose", "hfcs", "glucose-fructose",
        "proteína isolada", "proteina isolada", "protein isolate", "isolado de soja", "soy isolate",
        "gordura hidrogenada", "hydrogenated", "interesterificada",
        "maltodextrina", "maltodextrin", "dextrose",
        "amido modificado", "modified starch",
        "glutamato", "msg", "intensificador de sabor", "flavour enhancer",
        "espessante", "thickener", "goma xantana", "xanthan", "carragenina", "carrageenan",
        "estabilizador", "stabilizer", "humectante", "humectant",
        "conservante", "preservative", "nitrito", "nitrite", "benzoato", "benzoate",
        "mono e diglicéridos", "mono e digliceridos", "mono- and diglycerides",
        "soro de leite em pó", "whey powder", "polidextrose", "polydextrose"
    )

    private val nova3Markers = listOf(
        "sal", "salt", "açúcar", "acucar", "sugar",
        "fumado", "smoked", "curado", "cured", "salmoura", "brine",
        "fermento", "yeast", "conserva", "enlatado", "canned"
    )

    private val nova2Markers = listOf(
        "azeite", "olive oil", "óleo", "oleo", "oil",
        "manteiga", "butter", "vinagre", "vinegar",
        "mel", "honey", "farinha", "flour", "margarina"
    )

    fun estimateFromIngredients(
        ingredientsText: String,
        matchedAdditives: List<Additive>
    ): NovaResult {
        val normalized = normalize(ingredientsText)
        if (normalized.isBlank() && matchedAdditives.isEmpty()) {
            return NovaResult(
                group = null,
                source = ScoreSource.UNAVAILABLE,
                notePt = "Lista de ingredientes ausente para estimar a NOVA.",
                noteEn = "Ingredients list missing to estimate NOVA group."
            )
        }

        val triggers = linkedSetOf<String>()

        // Additives explicitly flagged as ultra-processing markers
        matchedAdditives.filter { it.isUltraProcessingMarker }.forEach {
            triggers.add("${it.code} (${it.namePt})")
        }

        // Direct text markers for NOVA 4
        nova4Markers.forEach { marker ->
            if (containsWord(normalized, normalize(marker))) {
                triggers.add(marker)
            }
        }

        // Any E-code inside text for cosmetic/industrial additives
        val eCodeRegex = Regex("\\be\\s?([1-9]\\d{2}[a-z]?)\\b", RegexOption.IGNORE_CASE)
        eCodeRegex.findAll(ingredientsText).forEach { match ->
            val code = "E${match.groupValues[1].uppercase()}"
            val matched = matchedAdditives.find { it.code.equals(code, ignoreCase = true) }
            if (matched != null && matched.isUltraProcessingMarker) {
                triggers.add("${matched.code} (${matched.namePt})")
            }
        }

        if (triggers.isNotEmpty()) {
            return NovaResult(
                group = 4,
                source = ScoreSource.ESTIMATED,
                triggerIngredients = triggers.take(6).toList(),
                notePt = "Estimativa pela lista de ingredientes: presença de marcadores típicos de ultraprocessamento (FAO NOVA 4).",
                noteEn = "Estimated from ingredients: contains typical ultra-processing markers (FAO NOVA 4)."
            )
        }

        val tokenCount = ingredientsText.split(",", ";").count { it.trim().isNotEmpty() }

        // Check NOVA 2 pure culinary ingredient (1-2 simple ingredients)
        if (tokenCount <= 2 && nova2Markers.any { containsWord(normalized, normalize(it)) }) {
            return NovaResult(
                group = 2,
                source = ScoreSource.ESTIMATED,
                triggerIngredients = emptyList(),
                notePt = "Estimativa: ingrediente culinário processado (NOVA 2).",
                noteEn = "Estimated: processed culinary ingredient (NOVA 2)."
            )
        }

        // Check NOVA 3 processed foods (multiple ingredients with salt/sugar/preservation)
        val foundNova3 = nova3Markers.filter { containsWord(normalized, normalize(it)) }
        if (tokenCount >= 2 && foundNova3.isNotEmpty()) {
            return NovaResult(
                group = 3,
                source = ScoreSource.ESTIMATED,
                triggerIngredients = foundNova3.take(4),
                notePt = "Estimativa: alimento processado simples com adição de sal, açúcar ou método tradicional de conservação (NOVA 3).",
                noteEn = "Estimated: simple processed food with added salt, sugar, or traditional preservation (NOVA 3)."
            )
        }

        return NovaResult(
            group = 1,
            source = ScoreSource.ESTIMATED,
            triggerIngredients = emptyList(),
            notePt = "Estimativa: sem marcadores de ultraprocessamento detetados (NOVA 1 — minimamente processado).",
            noteEn = "Estimated: no ultra-processing markers detected (NOVA 1 — minimally processed)."
        )
    }

    private fun normalize(input: String): String =
        Normalizer.normalize(input.lowercase(), Normalizer.Form.NFD)
            .replace(Regex("\\p{InCombiningDiacriticalMarks}+"), "")

    private fun containsWord(text: String, term: String): Boolean {
        val pattern = Regex("(?<![a-z0-9])${Regex.escape(term)}(?![a-z0-9])")
        return pattern.containsMatchIn(text)
    }
}
