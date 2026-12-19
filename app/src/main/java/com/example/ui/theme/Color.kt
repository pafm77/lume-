package com.example.ui.theme

import androidx.compose.ui.graphics.Color

// LUME Brand Palette extracted directly from the official LUME logo:
// - Deep Plum / Aubergine (L stroke & wordmark)
// - Flame Amber / Orange / Coral (flame-leaf mark)
// - Warm Cream background (#F9F4EE)
val LumePlum = Color(0xFF47122C)          // Primary deep plum
val LumePlumRich = Color(0xFF61173A)      // Rich berry plum fold
val LumePlumDark = Color(0xFF1B0B14)      // Dark-mode background
val LumePlumElevated = Color(0xFF26111D)  // Dark-mode elevated surface
val LumePlumCard = Color(0xFF301624)      // Dark-mode card surface
val LumePlumMuted = Color(0xFF3E1E2F)     // Dark-mode container / chip surface
val LumePlumTextDark = Color(0xFF260A18)  // High-contrast ink for amber/orange fills

val LumeFlameAmber = Color(0xFFFFA914)    // Golden amber highlight (pair with LumePlumTextDark)
val LumeFlameOrange = Color(0xFFFE7526)   // Vibrant orange flame accent
val LumeFlameCoral = Color(0xFFFE5454)    // Coral-red lower flame accent
val LumeAmberSoftBg = Color(0xFFFFF1D6)   // Subtle warm amber tint for light mode

val LumeWhite = Color(0xFFFFFFFF)
val LumeCream = Color(0xFFF9F4EE)         // Exact logo background warm cream
val LumeCreamAlt = Color(0xFFF1EAE1)      // Subtle light surface alt
val LumeBorderLight = Color(0xFFE3D9CD)   // Warm cream border
val LumeBorderDark = Color(0xFF4D273B)    // Subtle plum border in dark mode

val LumeTextPrimaryLight = Color(0xFF2C0B1B)
val LumeTextSecondaryLight = Color(0xFF6B5360)
val LumeTextPrimaryDark = Color(0xFFFAF5F0)
val LumeTextSecondaryDark = Color(0xFFCBB6C0)

// Keep WCAG high-contrast dark ink token for yellow official badges
val LumeInkDark = Color(0xFF1B0B14)

// Traffic Light Semantic Colors (always paired with icon + text label)
val StatusBeneficial = Color(0xFF1B7A43)
val StatusBeneficialBgLight = Color(0xFFE3F5EA)
val StatusBeneficialBgDark = Color(0xFF132D1E)

val StatusNeutral = Color(0xFF8C6200)
val StatusNeutralBgLight = Color(0xFFFFF4D6)
val StatusNeutralBgDark = Color(0xFF32270A)

val StatusCaution = Color(0xFFB3261E)
val StatusCautionBgLight = Color(0xFFFDECEA)
val StatusCautionBgDark = Color(0xFF3A1614)

// Official Nutri-Score Colors
val NutriScoreA = Color(0xFF038141)
val NutriScoreB = Color(0xFF85BB2F)
val NutriScoreC = Color(0xFFFECB02)
val NutriScoreD = Color(0xFFEE8100)
val NutriScoreE = Color(0xFFE63E11)

// Official NOVA Group Colors
val Nova1Color = Color(0xFF038141)
val Nova2Color = Color(0xFFFECB02)
val Nova3Color = Color(0xFFEE8100)
val Nova4Color = Color(0xFFE63E11)

// Special Profile Mode Accents (high contrast)
val KidsModeAccent = Color(0xFF1565C0)
val KidsModeBgLight = Color(0xFFE8F1FC)
val KidsModeBgDark = Color(0xFF112238)

val PregnancyModeAccent = Color(0xFF7B2D6E)
val PregnancyModeBgLight = Color(0xFFF8EBF5)
val PregnancyModeBgDark = Color(0xFF2D1629)
