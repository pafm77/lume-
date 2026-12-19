package com.example.ui.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.ExpandLess
import androidx.compose.material.icons.outlined.ExpandMore
import androidx.compose.material.icons.rounded.Factory
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.domain.model.AppLanguage
import com.example.domain.model.NovaResult
import com.example.domain.model.NutriScoreComponent
import com.example.domain.model.NutriScoreGrade
import com.example.domain.model.NutriScoreResult
import com.example.domain.model.ScoreSource
import com.example.domain.scoring.ProductAnalyzer
import com.example.i18n.lumeStrings
import com.example.ui.theme.LumeInkDark
import com.example.ui.theme.LumeWhite
import com.example.ui.theme.Nova1Color
import com.example.ui.theme.Nova2Color
import com.example.ui.theme.Nova3Color
import com.example.ui.theme.Nova4Color
import com.example.ui.theme.NutriScoreA
import com.example.ui.theme.NutriScoreB
import com.example.ui.theme.NutriScoreC
import com.example.ui.theme.NutriScoreD
import com.example.ui.theme.NutriScoreE
import com.example.ui.theme.StatusBeneficial
import com.example.ui.theme.StatusCaution

fun nutriScoreColor(grade: NutriScoreGrade): Color = when (grade) {
    NutriScoreGrade.A -> NutriScoreA
    NutriScoreGrade.B -> NutriScoreB
    NutriScoreGrade.C -> NutriScoreC
    NutriScoreGrade.D -> NutriScoreD
    NutriScoreGrade.E -> NutriScoreE
    NutriScoreGrade.UNKNOWN -> Color(0xFF7A7F8A)
}

fun nutriScoreContentColor(grade: NutriScoreGrade): Color = when (grade) {
    NutriScoreGrade.C -> LumeInkDark
    else -> LumeWhite
}

fun novaColor(group: Int?): Color = when (group) {
    1 -> Nova1Color
    2 -> Nova2Color
    3 -> Nova3Color
    4 -> Nova4Color
    else -> Color(0xFF7A7F8A)
}

fun novaContentColor(group: Int?): Color = if (group == 2) LumeInkDark else LumeWhite

fun novaLabel(group: Int?, lang: AppLanguage): String = if (lang == AppLanguage.EN) {
    when (group) {
        1 -> "Unprocessed"
        2 -> "Culinary ingredient"
        3 -> "Processed"
        4 -> "Ultra-processed"
        else -> "Unknown"
    }
} else {
    when (group) {
        1 -> "Não processado"
        2 -> "Ingred. culinário"
        3 -> "Processado"
        4 -> "Ultraprocessado"
        else -> "Desconhecido"
    }
}

/**
 * Standard horizontal Nutri-Score visual scale (A..E) highlighting the active grade.
 */
@Composable
fun NutriScoreScale(
    grade: NutriScoreGrade,
    compact: Boolean = false,
    modifier: Modifier = Modifier
) {
    val grades = listOf(NutriScoreGrade.A, NutriScoreGrade.B, NutriScoreGrade.C, NutriScoreGrade.D, NutriScoreGrade.E)
    Row(
        modifier = modifier.semantics { contentDescription = "Nutri-Score ${grade.letter}" },
        horizontalArrangement = Arrangement.spacedBy(if (compact) 2.dp else 4.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        grades.forEach { g ->
            val selected = g == grade
            val w = when {
                compact && selected -> 26.dp
                compact -> 18.dp
                selected -> 38.dp
                else -> 28.dp
            }
            val h = when {
                compact && selected -> 28.dp
                compact -> 20.dp
                selected -> 44.dp
                else -> 32.dp
            }
            Box(
                modifier = Modifier
                    .size(width = w, height = h)
                    .clip(RoundedCornerShape(if (selected) 10.dp else 6.dp))
                    .background(nutriScoreColor(g).copy(alpha = if (selected) 1f else 0.30f)),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = g.letter,
                    style = if (selected) {
                        MaterialTheme.typography.titleLarge.copy(
                            fontSize = if (compact) 14.sp else 20.sp,
                            fontWeight = FontWeight.Bold
                        )
                    } else {
                        MaterialTheme.typography.labelSmall.copy(
                            fontSize = if (compact) 10.sp else 12.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    },
                    color = if (selected) nutriScoreContentColor(g) else MaterialTheme.colorScheme.onSurface.copy(alpha = 0.72f)
                )
            }
        }
    }
}

@Composable
fun NovaBadge(
    group: Int?,
    compact: Boolean = false,
    modifier: Modifier = Modifier
) {
    val lang = lumeStrings().language
    Surface(
        modifier = modifier.semantics { contentDescription = "NOVA ${group ?: "?"} ${novaLabel(group, lang)}" },
        shape = RoundedCornerShape(if (compact) 10.dp else 14.dp),
        color = novaColor(group)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = if (compact) 8.dp else 12.dp, vertical = if (compact) 4.dp else 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Icon(
                imageVector = Icons.Rounded.Factory,
                contentDescription = null,
                tint = novaContentColor(group),
                modifier = Modifier.size(if (compact) 14.dp else 18.dp)
            )
            Text(
                text = if (group != null) "NOVA $group" else "NOVA ?",
                style = if (compact) MaterialTheme.typography.labelMedium else MaterialTheme.typography.titleLarge.copy(fontSize = 16.sp),
                fontWeight = FontWeight.Bold,
                color = novaContentColor(group)
            )
        }
    }
}

/**
 * Combined Nutri-Score + NOVA side-by-side summary card.
 * Explicitly displays plain-language explanation with NO opaque invented global score.
 */
@Composable
fun CombinedScoreCard(
    nutriScore: NutriScoreResult,
    nova: NovaResult,
    modifier: Modifier = Modifier
) {
    val s = lumeStrings()
    val summary = ProductAnalyzer.combinedSummarySentence(nutriScore.grade, nova, s.language)

    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.6f))
    ) {
        Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.Top
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(
                        text = s.nutriScoreTitle,
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    NutriScoreScale(grade = nutriScore.grade)
                    SourceBadgeText(source = nutriScore.source)
                }

                Column(
                    horizontalAlignment = Alignment.End,
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = s.novaTitle,
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    NovaBadge(group = nova.group)
                    Text(
                        text = novaLabel(nova.group, s.language),
                        style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.SemiBold),
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    SourceBadgeText(source = nova.source)
                }
            }

            HorizontalDivider(color = MaterialTheme.colorScheme.outline.copy(alpha = 0.45f))

            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(
                    text = s.combinedSummaryTitle,
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Text(
                    text = summary,
                    style = MaterialTheme.typography.bodyLarge.copy(fontWeight = FontWeight.Medium),
                    color = MaterialTheme.colorScheme.onSurface
                )
            }

            if (nova.triggerIngredients.isNotEmpty()) {
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = MaterialTheme.colorScheme.surfaceContainer
                ) {
                    Column(
                        modifier = Modifier.fillMaxWidth().padding(12.dp),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Text(
                            text = if (s.language == AppLanguage.EN) "NOVA markers detected:" else "Marcadores NOVA detetados:",
                            style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.SemiBold),
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Text(
                            text = nova.triggerIngredients.joinToString(" • "),
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun SourceBadgeText(source: ScoreSource) {
    val s = lumeStrings()
    val label = when (source) {
        ScoreSource.OPEN_FOOD_FACTS -> s.fromOpenFoodFacts
        ScoreSource.CALCULATED -> s.calculatedByApp
        ScoreSource.ESTIMATED -> s.estimatedByApp
        ScoreSource.UNAVAILABLE -> "—"
    }
    Text(
        text = label,
        style = MaterialTheme.typography.labelSmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )
}

/**
 * Interactive expandable Nutri-Score 2023 breakdown card showing negative vs positive components.
 */
@Composable
fun NutriScoreBreakdownCard(
    result: NutriScoreResult,
    modifier: Modifier = Modifier
) {
    val s = lumeStrings()
    var expanded by remember { mutableStateOf(true) }

    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(22.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { expanded = !expanded }
                    .padding(vertical = 4.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = s.nutritionPer100g,
                        style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold),
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    if (result.totalPoints != null) {
                        Text(
                            text = "${s.negativePointsLabel}: ${result.negativePoints}  •  ${s.positivePointsLabel}: −${result.positivePoints}",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
                Icon(
                    imageVector = if (expanded) Icons.Outlined.ExpandLess else Icons.Outlined.ExpandMore,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }

            AnimatedVisibility(visible = expanded) {
                Column(
                    modifier = Modifier.padding(top = 12.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    val note = if (s.language == AppLanguage.EN) result.noteEn else result.notePt
                    if (note.isNotBlank()) {
                        Text(
                            text = note,
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    result.components.forEach { comp ->
                        ComponentBarRow(component = comp, lang = s.language)
                    }
                }
            }
        }
    }
}

@Composable
private fun ComponentBarRow(component: NutriScoreComponent, lang: AppLanguage) {
    val label = when (component.key) {
        "energy" -> if (lang == AppLanguage.EN) "Energy" else "Energia"
        "sugars" -> if (lang == AppLanguage.EN) "Sugars" else "Açúcares"
        "sat_fat" -> if (lang == AppLanguage.EN) "Saturated fat" else "Gordura saturada"
        "salt" -> if (lang == AppLanguage.EN) "Salt" else "Sal"
        "sweeteners" -> if (lang == AppLanguage.EN) "Sweeteners" else "Edulcorantes"
        "fiber" -> if (lang == AppLanguage.EN) "Fiber" else "Fibra"
        "protein" -> if (lang == AppLanguage.EN) "Protein" else "Proteína"
        "fvl" -> if (lang == AppLanguage.EN) "Fruit, veg & legumes" else "Frutas, leg. e leguminosas"
        else -> component.key
    }
    val valueText = when {
        component.key == "sweeteners" -> if (component.points > 0) (if (lang == AppLanguage.EN) "Present" else "Presentes") else (if (lang == AppLanguage.EN) "Absent" else "Ausentes")
        component.key == "energy" -> "${component.valuePer100.toInt()} kJ"
        component.key == "fvl" -> "${component.valuePer100.toInt()}%"
        else -> "${String.format("%.1f", component.valuePer100)} ${component.unit}"
    }
    val progress = if (component.maxPoints > 0) (component.points.toFloat() / component.maxPoints).coerceIn(0f, 1f) else 0f
    val barColor = if (component.isNegative) StatusCaution else StatusBeneficial
    val ptsLabel = if (component.isNegative) "+${component.points}" else "−${component.points}"

    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            Text(text = label, style = MaterialTheme.typography.bodySmall.copy(fontWeight = FontWeight.Medium), color = MaterialTheme.colorScheme.onSurface)
            Text(
                text = "$valueText ($ptsLabel/${component.maxPoints} pts)",
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
        LinearProgressIndicator(
            progress = { progress },
            modifier = Modifier
                .fillMaxWidth()
                .height(8.dp)
                .clip(RoundedCornerShape(999.dp)),
            color = barColor,
            trackColor = MaterialTheme.colorScheme.surfaceContainer
        )
    }
}
