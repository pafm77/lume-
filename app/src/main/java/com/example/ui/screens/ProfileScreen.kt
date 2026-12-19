package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ChildCare
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.PregnantWoman
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.domain.model.ProfileOptions
import com.example.domain.model.UserProfile
import com.example.i18n.lumeStrings
import com.example.ui.components.EducationalDisclaimerBanner
import com.example.ui.components.LocalFloatingNavBottomPadding
import com.example.ui.theme.KidsModeAccent
import com.example.ui.theme.KidsModeBgDark
import com.example.ui.theme.KidsModeBgLight
import com.example.ui.theme.LocalLumeThemeExtras
import com.example.ui.theme.LumeFlameAmber
import com.example.ui.theme.LumePlumTextDark
import com.example.ui.theme.PregnancyModeAccent
import com.example.ui.theme.PregnancyModeBgDark
import com.example.ui.theme.PregnancyModeBgLight

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ProfileScreen(
    profile: UserProfile,
    onToggleAllergy: (String) -> Unit,
    onToggleIntolerance: (String) -> Unit,
    onToggleDiet: (String) -> Unit,
    onSetKidsMode: (Boolean) -> Unit,
    onSetPregnancyMode: (Boolean) -> Unit
) {
    val s = lumeStrings()
    val isDark = LocalLumeThemeExtras.current.isDark

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(
            start = 16.dp,
            top = 14.dp,
            end = 16.dp,
            bottom = 16.dp + LocalFloatingNavBottomPadding.current
        ),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Text(s.profileTitle, style = MaterialTheme.typography.headlineMedium.copy(fontWeight = FontWeight.SemiBold))
        }

        // Local-only GDPR privacy promise
        item {
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(18.dp),
                color = MaterialTheme.colorScheme.surfaceContainer,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
            ) {
                Row(modifier = Modifier.padding(14.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Icon(Icons.Rounded.Lock, contentDescription = null, modifier = Modifier.size(20.dp))
                    Text(s.profilePrivacyNote, style = MaterialTheme.typography.bodySmall)
                }
            }
        }

        // Special Modes
        item {
            Text(s.specialModesTitle, style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold))
        }
        item {
            SpecialModeCard(
                title = s.kidsModeTitle,
                description = s.kidsModeDesc,
                icon = Icons.Rounded.ChildCare,
                accent = KidsModeAccent,
                background = if (isDark) KidsModeBgDark else KidsModeBgLight,
                checked = profile.kidsMode,
                onCheckedChange = onSetKidsMode,
                testTag = "kids_mode_switch"
            )
        }
        item {
            SpecialModeCard(
                title = s.pregnancyModeTitle,
                description = s.pregnancyModeDesc,
                icon = Icons.Rounded.PregnantWoman,
                accent = PregnancyModeAccent,
                background = if (isDark) PregnancyModeBgDark else PregnancyModeBgLight,
                checked = profile.pregnancyMode,
                onCheckedChange = onSetPregnancyMode,
                testTag = "pregnancy_mode_switch"
            )
        }

        // Allergies
        item {
            ProfileChipGroupCard(
                title = s.allergiesTitle,
                options = ProfileOptions.allergies,
                selectedIds = profile.allergies,
                onToggle = onToggleAllergy,
                lang = s.language
            )
        }

        // Intolerances
        item {
            ProfileChipGroupCard(
                title = s.intolerancesTitle,
                options = ProfileOptions.intolerances,
                selectedIds = profile.intolerances,
                onToggle = onToggleIntolerance,
                lang = s.language
            )
        }

        // Diets
        item {
            ProfileChipGroupCard(
                title = s.dietsTitle,
                options = ProfileOptions.diets,
                selectedIds = profile.diets,
                onToggle = onToggleDiet,
                lang = s.language
            )
        }

        item { EducationalDisclaimerBanner() }
    }
}

@Composable
private fun SpecialModeCard(
    title: String,
    description: String,
    icon: ImageVector,
    accent: Color,
    background: Color,
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    testTag: String
) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(22.dp),
        color = if (checked) background else MaterialTheme.colorScheme.surfaceVariant,
        border = BorderStroke(1.dp, if (checked) accent else MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Icon(icon, contentDescription = null, tint = accent, modifier = Modifier.size(28.dp))
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                Text(title, style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold))
                Text(description, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Switch(
                checked = checked,
                onCheckedChange = onCheckedChange,
                modifier = Modifier.testTag(testTag)
            )
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ProfileChipGroupCard(
    title: String,
    options: List<ProfileOptions.Option>,
    selectedIds: Set<String>,
    onToggle: (String) -> Unit,
    lang: com.example.domain.model.AppLanguage
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(22.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
    ) {
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text(title, style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                options.forEach { opt ->
                    val selected = opt.id in selectedIds
                    FilterChip(
                        selected = selected,
                        onClick = { onToggle(opt.id) },
                        label = { Text(opt.label(lang)) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = LumeFlameAmber,
                            selectedLabelColor = LumePlumTextDark
                        )
                    )
                }
            }
        }
    }
}
