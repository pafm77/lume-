package com.example.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

private val ColorErrorDark = Color(0xFFFFB4AB)

private val LumeDarkColorScheme = darkColorScheme(
    primary = LumeGoldDark,
    onPrimary = LumePlumTextDark,
    primaryContainer = LumeActiveDark,
    onPrimaryContainer = LumeGoldDark,
    secondary = LumeFlameOrange,
    onSecondary = LumePlumTextDark,
    secondaryContainer = LumePlumMuted,
    onSecondaryContainer = LumeTextPrimaryDark,
    tertiary = LumeFlameCoral,
    onTertiary = LumePlumTextDark,
    background = LumePlumDark,
    onBackground = LumeTextPrimaryDark,
    surface = LumePlumElevated,
    onSurface = LumeTextPrimaryDark,
    surfaceVariant = LumePlumElevated,
    onSurfaceVariant = LumeTextSecondaryDark,
    surfaceContainerLowest = LumePlumDark,
    surfaceContainerLow = LumePlumElevated,
    surfaceContainer = LumePlumMuted,
    surfaceContainerHigh = LumeActiveDark,
    outline = LumeBorderDark,
    outlineVariant = LumePlumMuted,
    error = ColorErrorDark,
    onError = LumePlumTextDark
)

private val LumeLightColorScheme = lightColorScheme(
    primary = LumePlum,
    onPrimary = LumeWhite,
    primaryContainer = LumeActiveLight,
    onPrimaryContainer = LumeBrandLight,
    secondary = LumeFlameOrange,
    onSecondary = LumePlumTextDark,
    secondaryContainer = LumeCreamAlt,
    onSecondaryContainer = LumeBrandLight,
    tertiary = LumeFlameCoral,
    onTertiary = LumeWhite,
    background = LumeCream,
    onBackground = LumeTextPrimaryLight,
    surface = LumeWhite,
    onSurface = LumeTextPrimaryLight,
    surfaceVariant = LumeWhite,
    onSurfaceVariant = LumeTextSecondaryLight,
    surfaceContainerLowest = LumeWhite,
    surfaceContainerLow = LumeWhite,
    surfaceContainer = LumeCreamAlt,
    surfaceContainerHigh = LumeActiveLight,
    outline = LumeBorderLight,
    outlineVariant = LumeCreamAlt,
    error = StatusCaution,
    onError = LumeWhite
)

val LumeShapes = Shapes(
    small = RoundedCornerShape(14.dp),
    medium = RoundedCornerShape(20.dp),
    large = RoundedCornerShape(24.dp),
    extraLarge = RoundedCornerShape(32.dp)
)

data class LumeThemeExtras(
    val isDark: Boolean,
    val brandAccent: Color = LumeBrandLight,
    val activeContainer: Color = LumeActiveLight,
    val navBg: Color = LumeWhite,
    val navActive: Color = LumeNavActiveLight,
    val softSurface: Color = LumeCreamAlt,
    val flameAmber: Color = LumeFlameAmber,
    val flameOrange: Color = LumeFlameOrange,
    val flameCoral: Color = LumeFlameCoral,
    val onFlameAccent: Color = LumePlumTextDark
)

val LocalLumeThemeExtras = staticCompositionLocalOf { LumeThemeExtras(isDark = false) }

@Composable
fun LumeTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    fontScale: Float = 1.0f,
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) LumeDarkColorScheme else LumeLightColorScheme
    val typography = buildLumeTypography(fontScale.coerceIn(0.85f, 1.35f))
    val extras = if (darkTheme) {
        LumeThemeExtras(
            isDark = true,
            brandAccent = LumeGoldDark,
            activeContainer = LumeActiveDark,
            navBg = LumeNavBgDark,
            navActive = LumeNavActiveDark,
            softSurface = LumePlumMuted,
            flameAmber = LumeGoldDark,
            onFlameAccent = LumePlumTextDark
        )
    } else {
        LumeThemeExtras(
            isDark = false,
            brandAccent = LumeBrandLight,
            activeContainer = LumeActiveLight,
            navBg = LumeWhite,
            navActive = LumeNavActiveLight,
            softSurface = LumeCreamAlt,
            flameAmber = LumeFlameAmber,
            onFlameAccent = LumeTextPrimaryLight
        )
    }

    CompositionLocalProvider(
        LocalLumeThemeExtras provides extras
    ) {
        MaterialTheme(
            colorScheme = colorScheme,
            typography = typography,
            shapes = LumeShapes,
            content = content
        )
    }
}
