package com.example.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.ChildCare
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.PregnantWoman
import androidx.compose.material.icons.rounded.WarningAmber
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.domain.model.AdditiveStatus
import com.example.domain.model.AlertKind
import com.example.domain.model.EvidenceLevel
import com.example.domain.model.PersonalizedAlert
import com.example.i18n.lumeStrings
import com.example.ui.theme.KidsModeAccent
import com.example.ui.theme.KidsModeBgDark
import com.example.ui.theme.KidsModeBgLight
import com.example.ui.theme.LocalLumeThemeExtras
import com.example.ui.theme.PregnancyModeAccent
import com.example.ui.theme.PregnancyModeBgDark
import com.example.ui.theme.PregnancyModeBgLight
import com.example.ui.theme.StatusBeneficial
import com.example.ui.theme.StatusBeneficialBgDark
import com.example.ui.theme.StatusBeneficialBgLight
import com.example.ui.theme.StatusCaution
import com.example.ui.theme.StatusCautionBgDark
import com.example.ui.theme.StatusCautionBgLight
import com.example.ui.theme.StatusNeutral
import com.example.ui.theme.StatusNeutralBgDark
import com.example.ui.theme.StatusNeutralBgLight

@Composable
fun AdditiveStatusPill(
    status: AdditiveStatus,
    modifier: Modifier = Modifier
) {
    val s = lumeStrings()
    val isDark = LocalLumeThemeExtras.current.isDark
    val (label, fg, bg, icon) = when (status) {
        AdditiveStatus.BENEFICIAL -> StatusStyle(
            s.statusBeneficial, StatusBeneficial,
            if (isDark) StatusBeneficialBgDark else StatusBeneficialBgLight,
            Icons.Rounded.CheckCircle
        )
        AdditiveStatus.NEUTRAL -> StatusStyle(
            s.statusNeutral, StatusNeutral,
            if (isDark) StatusNeutralBgDark else StatusNeutralBgLight,
            Icons.Rounded.Info
        )
        AdditiveStatus.CAUTION -> StatusStyle(
            s.statusCaution, StatusCaution,
            if (isDark) StatusCautionBgDark else StatusCautionBgLight,
            Icons.Rounded.WarningAmber
        )
    }
    Surface(
        modifier = modifier,
        shape = RoundedCornerShape(999.dp),
        color = bg
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(5.dp)
        ) {
            Icon(imageVector = icon, contentDescription = null, tint = fg, modifier = Modifier.size(14.dp))
            Text(text = label, style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.SemiBold), color = fg)
        }
    }
}

private data class StatusStyle(val label: String, val fg: Color, val bg: Color, val icon: ImageVector)

@Composable
fun EvidenceBadge(level: EvidenceLevel, modifier: Modifier = Modifier) {
    val s = lumeStrings()
    val isDark = LocalLumeThemeExtras.current.isDark
    val (label, fg, bg) = when (level) {
        EvidenceLevel.STRONG -> Triple(s.evidenceStrong, StatusBeneficial, if (isDark) StatusBeneficialBgDark else StatusBeneficialBgLight)
        EvidenceLevel.MODERATE -> Triple(s.evidenceModerate, StatusNeutral, if (isDark) StatusNeutralBgDark else StatusNeutralBgLight)
        EvidenceLevel.WEAK -> Triple(s.evidenceWeak, StatusCaution, if (isDark) StatusCautionBgDark else StatusCautionBgLight)
    }
    Surface(modifier = modifier, shape = RoundedCornerShape(999.dp), color = bg) {
        Text(
            text = label,
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp),
            style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.SemiBold),
            color = fg
        )
    }
}

@Composable
fun PersonalizedAlertCard(
    alert: PersonalizedAlert,
    modifier: Modifier = Modifier
) {
    val s = lumeStrings()
    val isDark = LocalLumeThemeExtras.current.isDark
    val (accent, bg, icon) = when (alert.kind) {
        AlertKind.ALLERGEN -> Triple(
            StatusCaution,
            if (isDark) StatusCautionBgDark else StatusCautionBgLight,
            Icons.Rounded.WarningAmber
        )
        AlertKind.KIDS -> Triple(
            KidsModeAccent,
            if (isDark) KidsModeBgDark else KidsModeBgLight,
            Icons.Rounded.ChildCare
        )
        AlertKind.PREGNANCY -> Triple(
            PregnancyModeAccent,
            if (isDark) PregnancyModeBgDark else PregnancyModeBgLight,
            Icons.Rounded.PregnantWoman
        )
        else -> Triple(
            StatusNeutral,
            if (isDark) StatusNeutralBgDark else StatusNeutralBgLight,
            Icons.Rounded.Info
        )
    }
    Surface(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(18.dp),
        color = bg,
        border = BorderStroke(1.dp, accent.copy(alpha = 0.35f))
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.Top
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = accent,
                modifier = Modifier.size(22.dp).padding(top = 2.dp)
            )
            Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
                Text(
                    text = alert.title(s.language),
                    style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold),
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                    text = alert.message(s.language),
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                    text = alert.source,
                    style = MaterialTheme.typography.labelSmall,
                    color = accent
                )
            }
        }
    }
}
