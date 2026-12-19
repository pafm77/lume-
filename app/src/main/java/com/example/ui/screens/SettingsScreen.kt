package com.example.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.DeleteOutline
import androidx.compose.material.icons.outlined.ExpandLess
import androidx.compose.material.icons.outlined.ExpandMore
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.domain.model.AppLanguage
import com.example.domain.model.ThemeMode
import com.example.domain.model.UserProfile
import com.example.i18n.lumeStrings
import com.example.legal.LegalTexts
import com.example.ui.components.EducationalDisclaimerBanner
import com.example.ui.components.LocalFloatingNavBottomPadding
import com.example.ui.components.LumeFlameDivider
import com.example.ui.theme.LumeBorderLight
import com.example.ui.theme.LumeCream
import com.example.ui.theme.LumeFlameAmber
import com.example.ui.theme.LumePlumTextDark

@Composable
fun SettingsScreen(
    profile: UserProfile,
    onLanguageChange: (AppLanguage) -> Unit,
    onThemeChange: (ThemeMode) -> Unit,
    onFontScaleChange: (Float) -> Unit,
    onClearData: () -> Unit
) {
    val s = lumeStrings()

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
            Text(s.settingsTitle, style = MaterialTheme.typography.headlineMedium.copy(fontWeight = FontWeight.SemiBold))
        }

        // Official LUME brand badge card
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = LumeCream),
                border = BorderStroke(1.dp, LumeBorderLight)
            ) {
                Column(
                    modifier = Modifier.fillMaxWidth().padding(18.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Image(
                        painter = painterResource(id = R.drawable.lume_logo_full),
                        contentDescription = "LUME — ${s.slogan}",
                        contentScale = ContentScale.Fit,
                        modifier = Modifier.size(132.dp)
                    )
                    LumeFlameDivider()
                }
            }
        }

        // Language
        item {
            SettingsCard(title = s.languageLabel) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    AppLanguage.entries.forEach { lang ->
                        FilterChip(
                            selected = profile.language == lang,
                            onClick = { onLanguageChange(lang) },
                            label = { Text(lang.label) },
                            modifier = Modifier.testTag("settings_lang_${lang.code}"),
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = LumeFlameAmber,
                                selectedLabelColor = LumePlumTextDark
                            )
                        )
                    }
                }
            }
        }

        // Theme
        item {
            SettingsCard(title = s.themeLabel) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf(
                        ThemeMode.SYSTEM to s.themeSystem,
                        ThemeMode.LIGHT to s.themeLight,
                        ThemeMode.DARK to s.themeDark
                    ).forEach { (mode, label) ->
                        FilterChip(
                            selected = profile.themeMode == mode,
                            onClick = { onThemeChange(mode) },
                            label = { Text(label) },
                            modifier = Modifier.testTag("settings_theme_${mode.name.lowercase()}"),
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = LumeFlameAmber,
                                selectedLabelColor = LumePlumTextDark
                            )
                        )
                    }
                }
            }
        }

        // Accessibility font scale
        item {
            SettingsCard(title = "${s.fontSizeLabel} (${(profile.fontScale * 100).toInt()}%)") {
                Slider(
                    value = profile.fontScale,
                    onValueChange = onFontScaleChange,
                    valueRange = 0.85f..1.35f,
                    steps = 4,
                    modifier = Modifier.testTag("settings_font_slider")
                )
            }
        }

        // About, sources & legal documents (PT/EN)
        item {
            Text(s.aboutSourcesTitle, style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold))
        }
        item {
            ExpandableLegalCard(
                title = s.privacyPolicyTitle,
                content = LegalTexts.privacyPolicy(s.language)
            )
        }
        item {
            ExpandableLegalCard(
                title = s.termsTitle,
                content = LegalTexts.termsOfUse(s.language)
            )
        }
        item {
            ExpandableLegalCard(
                title = s.sourcesRegulationsTitle,
                content = LegalTexts.sourcesAndRegulations(s.language)
            )
        }
        item {
            ExpandableLegalCard(
                title = s.aiTransparencyTitle,
                content = LegalTexts.aiTransparencyNote(s.language)
            )
        }

        // Clear all local data (GDPR Right to Erasure)
        item {
            OutlinedButton(
                onClick = onClearData,
                modifier = Modifier.fillMaxWidth().testTag("settings_clear_data_button"),
                shape = RoundedCornerShape(16.dp)
            ) {
                Icon(Icons.Outlined.DeleteOutline, contentDescription = null, modifier = Modifier.padding(end = 8.dp))
                Text(s.clearDataButton)
            }
        }

        item { EducationalDisclaimerBanner() }
    }
}

@Composable
private fun SettingsCard(title: String, content: @Composable () -> Unit) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
    ) {
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text(title, style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold))
            content()
        }
    }
}

@Composable
private fun ExpandableLegalCard(title: String, content: String) {
    var expanded by remember { mutableStateOf(false) }
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(20.dp),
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
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold),
                    modifier = Modifier.weight(1f)
                )
                Icon(
                    imageVector = if (expanded) Icons.Outlined.ExpandLess else Icons.Outlined.ExpandMore,
                    contentDescription = null
                )
            }
            AnimatedVisibility(visible = expanded) {
                Text(
                    text = content,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 10.dp)
                )
            }
        }
    }
}
