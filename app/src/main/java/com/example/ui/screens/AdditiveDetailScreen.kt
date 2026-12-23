package com.example.ui.screens

import android.content.Intent
import android.net.Uri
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.OpenInNew
import androidx.compose.material.icons.rounded.Balance
import androidx.compose.material.icons.rounded.CheckCircleOutline
import androidx.compose.material.icons.rounded.ChildCare
import androidx.compose.material.icons.rounded.Gavel
import androidx.compose.material.icons.rounded.Medication
import androidx.compose.material.icons.rounded.PregnantWoman
import androidx.compose.material.icons.rounded.ReportProblem
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.domain.model.Additive
import com.example.domain.model.AppLanguage
import com.example.i18n.lumeStrings
import com.example.ui.components.AdditiveStatusPill
import com.example.ui.components.EducationalDisclaimerBanner
import com.example.ui.components.EvidenceBadge
import com.example.ui.theme.KidsModeAccent
import com.example.ui.theme.KidsModeBgDark
import com.example.ui.theme.KidsModeBgLight
import com.example.ui.theme.LocalLumeThemeExtras
import com.example.ui.theme.PregnancyModeAccent
import com.example.ui.theme.PregnancyModeBgDark
import com.example.ui.theme.PregnancyModeBgLight

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AdditiveDetailScreen(
    additive: Additive,
    kidsMode: Boolean,
    pregnancyMode: Boolean,
    onBack: () -> Unit
) {
    val s = lumeStrings()
    val context = LocalContext.current
    val isDark = LocalLumeThemeExtras.current.isDark

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("${additive.code} — ${additive.displayName(s.language)}") },
                navigationIcon = {
                    IconButton(onClick = onBack, modifier = Modifier.testTag("additive_back_button")) {
                        Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = s.backContentDesc)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = MaterialTheme.colorScheme.background)
            )
        }
    ) { padding ->
        LazyColumn(
            modifier = Modifier.fillMaxSize().padding(padding),
            contentPadding = PaddingValues(horizontal = 16.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            // Header
            item {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.55f))
                ) {
                    Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = additive.code,
                                style = MaterialTheme.typography.displaySmall.copy(fontWeight = FontWeight.Bold)
                            )
                            AdditiveStatusPill(status = additive.parsedStatus())
                        }
                        Text(
                            text = additive.displayName(s.language),
                            style = MaterialTheme.typography.headlineSmall
                        )
                        Text(
                            text = "${s.functionLabel}: ${additive.displayCategory(s.language)}",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }

            // Plain 2-sentence summary
            item {
                DetailSectionCard(title = s.simpleSummaryLabel, icon = null) {
                    Text(
                        text = additive.displaySummary(s.language, kidsMode),
                        style = MaterialTheme.typography.bodyLarge
                    )
                }
            }

            // Kids warning (always shown if Southampton Six or if Kids Mode active & warning exists)
            val kidsWarn = additive.displayKidsWarning(s.language)
            if (!kidsWarn.isNullOrBlank() && (additive.isSouthamptonSix || kidsMode)) {
                item {
                    Surface(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(20.dp),
                        color = if (isDark) KidsModeBgDark else KidsModeBgLight,
                        border = BorderStroke(1.dp, KidsModeAccent.copy(alpha = 0.45f))
                    ) {
                        Row(modifier = Modifier.padding(16.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                            Icon(Icons.Rounded.ChildCare, contentDescription = null, tint = KidsModeAccent, modifier = Modifier.size(24.dp))
                            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                Text(s.kidsWarningTitle, style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold), color = KidsModeAccent)
                                Text(kidsWarn, style = MaterialTheme.typography.bodyMedium)
                            }
                        }
                    }
                }
            }

            // Pregnancy warning
            val pregWarn = additive.displayPregnancyWarning(s.language)
            if (!pregWarn.isNullOrBlank() && (pregnancyMode || additive.isSweetener || additive.code == "E250")) {
                item {
                    Surface(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(20.dp),
                        color = if (isDark) PregnancyModeBgDark else PregnancyModeBgLight,
                        border = BorderStroke(1.dp, PregnancyModeAccent.copy(alpha = 0.45f))
                    ) {
                        Row(modifier = Modifier.padding(16.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                            Icon(Icons.Rounded.PregnantWoman, contentDescription = null, tint = PregnancyModeAccent, modifier = Modifier.size(24.dp))
                            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                Text(s.pregnancyWarningTitle, style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold), color = PregnancyModeAccent)
                                Text(pregWarn, style = MaterialTheme.typography.bodyMedium)
                            }
                        }
                    }
                }
            }

            // Benefits & Risks
            item {
                DetailSectionCard(title = s.benefitsLabel, icon = Icons.Rounded.CheckCircleOutline) {
                    Text(additive.displayBenefits(s.language), style = MaterialTheme.typography.bodyMedium)
                }
            }
            item {
                DetailSectionCard(title = s.risksLabel, icon = Icons.Rounded.ReportProblem) {
                    Text(additive.displayRisks(s.language), style = MaterialTheme.typography.bodyMedium)
                }
            }

            // Hazard vs Risk (always explicit!)
            item {
                DetailSectionCard(title = s.hazardVsRiskTitle, icon = Icons.Rounded.Balance) {
                    Text(additive.displayHazardVsRisk(s.language), style = MaterialTheme.typography.bodyMedium)
                }
            }

            // EFSA ADI Dose card
            item {
                DetailSectionCard(title = s.doseAdiLabel, icon = Icons.Rounded.Medication) {
                    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text(
                            text = if (s.language == AppLanguage.EN) additive.dose.adiTextEn else additive.dose.adiTextPt,
                            style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold)
                        )
                        Text(
                            text = if (s.language == AppLanguage.EN) additive.dose.thresholdNoteEn else additive.dose.thresholdNotePt,
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Text(
                            text = "${additive.dose.source} (${additive.dose.reviewYear})",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }

            // Scientific studies (tappable real links!)
            item {
                Text(
                    text = s.studiesTitle,
                    style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold)
                )
            }
            items(additive.studies, key = { "${it.title}_${it.year}" }) { study ->
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable {
                            if (study.url.startsWith("https://")) {
                                runCatching {
                                    context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(study.url)))
                                }
                            }
                        }
                        .testTag("study_link_${study.year}"),
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
                ) {
                    Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            EvidenceBadge(level = study.parsedEvidence())
                            Text(
                                text = "${study.year} • ${if (s.language == AppLanguage.EN) study.typeEn else study.typePt}",
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        Text(
                            text = study.title,
                            style = MaterialTheme.typography.bodyMedium.copy(fontWeight = FontWeight.Medium)
                        )
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                text = study.source,
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                modifier = Modifier.weight(1f)
                            )
                            Icon(Icons.AutoMirrored.Rounded.OpenInNew, contentDescription = s.openSourceLink, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text(s.openSourceLink, style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.SemiBold))
                        }
                    }
                }
            }

            // EU Regulation note
            item {
                DetailSectionCard(title = s.regulationLabel, icon = Icons.Rounded.Gavel) {
                    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Text(additive.regulationNote, style = MaterialTheme.typography.bodyMedium)
                        Text(
                            text = additive.officialSources.joinToString(" • "),
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }

            item {
                EducationalDisclaimerBanner()
            }
        }
    }
}

@Composable
private fun DetailSectionCard(
    title: String,
    icon: androidx.compose.ui.graphics.vector.ImageVector?,
    content: @Composable () -> Unit
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
    ) {
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (icon != null) {
                    Icon(icon, contentDescription = null, modifier = Modifier.size(18.dp), tint = MaterialTheme.colorScheme.onSurface)
                }
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold),
                    color = MaterialTheme.colorScheme.onSurface
                )
            }
            content()
        }
    }
}
