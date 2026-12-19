package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.SwapHoriz
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.domain.model.FoodProduct
import com.example.i18n.lumeStrings
import com.example.ui.components.EducationalDisclaimerBanner
import com.example.ui.components.LocalFloatingNavBottomPadding
import com.example.ui.components.NovaBadge
import com.example.ui.components.NutriScoreScale
import com.example.ui.theme.StatusBeneficial

@Composable
fun CompareScreen(
    history: List<FoodProduct>,
    selectedBarcodeA: String?,
    selectedBarcodeB: String?,
    onSelectA: (String?) -> Unit,
    onSelectB: (String?) -> Unit,
    onSwap: () -> Unit
) {
    val s = lumeStrings()
    val productA = history.firstOrNull { it.barcode == selectedBarcodeA } ?: history.getOrNull(0)
    val productB = history.firstOrNull { it.barcode == selectedBarcodeB } ?: history.getOrNull(1)

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(
            start = 16.dp,
            top = 14.dp,
            end = 16.dp,
            bottom = 16.dp + LocalFloatingNavBottomPadding.current
        ),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(s.compareTitle, style = MaterialTheme.typography.headlineMedium.copy(fontWeight = FontWeight.SemiBold))
                Text(s.compareSubtitle, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }

        if (history.size < 2) {
            item {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(22.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer)
                ) {
                    Text(
                        text = if (s.language.code == "en")
                            "Scan or search at least 2 products to compare them side by side."
                        else
                            "Digitaliza ou pesquisa pelo menos 2 produtos para os comparares lado a lado.",
                        modifier = Modifier.padding(20.dp),
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        } else {
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    ProductPickerCard(
                        label = s.selectProductA,
                        selected = productA,
                        options = history,
                        onSelect = { onSelectA(it.barcode) },
                        modifier = Modifier.weight(1f)
                    )
                    ProductPickerCard(
                        label = s.selectProductB,
                        selected = productB,
                        options = history,
                        onSelect = { onSelectB(it.barcode) },
                        modifier = Modifier.weight(1f)
                    )
                }
            }

            item {
                OutlinedButton(
                    onClick = onSwap,
                    modifier = Modifier.fillMaxWidth().testTag("compare_swap_button"),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Icon(Icons.Rounded.SwapHoriz, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(8.dp))
                    Text(s.swapProducts)
                }
            }

            if (productA != null && productB != null) {
                item {
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(24.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.55f))
                    ) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                            // Nutri-Score row
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                NutriScoreScale(productA.nutriScore.grade, compact = true)
                                Text(s.metricNutriScore, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                                NutriScoreScale(productB.nutriScore.grade, compact = true)
                            }
                            HorizontalDivider(color = MaterialTheme.colorScheme.outline.copy(alpha = 0.4f))

                            // NOVA row
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                NovaBadge(productA.nova.group, compact = true)
                                Text(s.metricNova, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                                NovaBadge(productB.nova.group, compact = true)
                            }
                            HorizontalDivider(color = MaterialTheme.colorScheme.outline.copy(alpha = 0.4f))

                            CompareNumberRow(
                                label = s.metricAdditives,
                                a = productA.matchedAdditives.size.toDouble(),
                                b = productB.matchedAdditives.size.toDouble(),
                                unit = "",
                                lowerIsBetter = true
                            )
                            CompareNumberRow(s.metricSugars, productA.nutriments.sugarsG, productB.nutriments.sugarsG, "g", lowerIsBetter = true)
                            CompareNumberRow(s.metricSalt, productA.nutriments.saltG, productB.nutriments.saltG, "g", lowerIsBetter = true)
                            CompareNumberRow(s.metricSatFat, productA.nutriments.saturatedFatG, productB.nutriments.saturatedFatG, "g", lowerIsBetter = true)
                            CompareNumberRow(s.metricFiber, productA.nutriments.fiberG, productB.nutriments.fiberG, "g", lowerIsBetter = false)
                            CompareNumberRow(s.metricProtein, productA.nutriments.proteinG, productB.nutriments.proteinG, "g", lowerIsBetter = false)
                        }
                    }
                }
            }
        }

        item { EducationalDisclaimerBanner() }
    }
}

@Composable
private fun ProductPickerCard(
    label: String,
    selected: FoodProduct?,
    options: List<FoodProduct>,
    onSelect: (FoodProduct) -> Unit,
    modifier: Modifier = Modifier
) {
    var expanded by remember { mutableStateOf(false) }
    Surface(
        modifier = modifier.clickable { expanded = true },
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceVariant,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
    ) {
        Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(2.dp)) {
            Text(label, style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text(
                text = selected?.name ?: "—",
                style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            DropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
                options.forEach { p ->
                    DropdownMenuItem(
                        text = { Text("${p.name} (${p.nutriScore.grade.letter})", maxLines = 1, overflow = TextOverflow.Ellipsis) },
                        onClick = {
                            onSelect(p)
                            expanded = false
                        }
                    )
                }
            }
        }
    }
}

@Composable
private fun CompareNumberRow(
    label: String,
    a: Double?,
    b: Double?,
    unit: String,
    lowerIsBetter: Boolean
) {
    val aBetter = a != null && b != null && (if (lowerIsBetter) a < b else a > b)
    val bBetter = a != null && b != null && (if (lowerIsBetter) b < a else b > a)

    Row(
        modifier = Modifier.fillMaxWidth().padding(vertical = 2.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Row(modifier = Modifier.weight(1f), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
            if (aBetter) Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = StatusBeneficial, modifier = Modifier.size(16.dp))
            Text(
                text = a?.let { if (unit.isEmpty()) "${it.toInt()}" else "${String.format("%.1f", it)} $unit" } ?: "—",
                style = MaterialTheme.typography.titleSmall.copy(fontWeight = if (aBetter) FontWeight.Bold else FontWeight.Normal),
                color = if (aBetter) StatusBeneficial else MaterialTheme.colorScheme.onSurface
            )
        }
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            textAlign = TextAlign.Center,
            modifier = Modifier.weight(1.2f)
        )
        Row(
            modifier = Modifier.weight(1f),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(4.dp, Alignment.End)
        ) {
            Text(
                text = b?.let { if (unit.isEmpty()) "${it.toInt()}" else "${String.format("%.1f", it)} $unit" } ?: "—",
                style = MaterialTheme.typography.titleSmall.copy(fontWeight = if (bBetter) FontWeight.Bold else FontWeight.Normal),
                color = if (bBetter) StatusBeneficial else MaterialTheme.colorScheme.onSurface
            )
            if (bBetter) Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = StatusBeneficial, modifier = Modifier.size(16.dp))
        }
    }
}
