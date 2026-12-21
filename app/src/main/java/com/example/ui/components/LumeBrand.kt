package com.example.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.DocumentScanner
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material.icons.outlined.VerifiedUser
import androidx.compose.material.icons.rounded.QrCodeScanner
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.R
import com.example.domain.model.AppLanguage
import com.example.i18n.lumeStrings
import com.example.ui.theme.LocalLumeThemeExtras
import com.example.ui.theme.LumeBorderLight
import com.example.ui.theme.LumeCodeBgDark
import com.example.ui.theme.LumeCodeBgLight0
import com.example.ui.theme.LumeCodeBgLight1
import com.example.ui.theme.LumeCodeBgLight2
import com.example.ui.theme.LumeCodeFgDark0
import com.example.ui.theme.LumeCodeFgDark1
import com.example.ui.theme.LumeCodeFgDark2
import com.example.ui.theme.LumeCodeFgLight0
import com.example.ui.theme.LumeCodeFgLight1
import com.example.ui.theme.LumeCodeFgLight2
import com.example.ui.theme.LumeCream
import com.example.ui.theme.LumeFlameAmber
import com.example.ui.theme.LumeFlameCoral
import com.example.ui.theme.LumeFlameOrange
import com.example.ui.theme.LumeHeroDarkEnd
import com.example.ui.theme.LumeHeroDarkMid
import com.example.ui.theme.LumeHeroDarkSecondaryBg
import com.example.ui.theme.LumeHeroDarkSecondaryBorder
import com.example.ui.theme.LumeHeroDarkSpan
import com.example.ui.theme.LumeHeroDarkStart
import com.example.ui.theme.LumeHeroDarkSub
import com.example.ui.theme.LumeHeroDarkTitle
import com.example.ui.theme.LumeHeroLightEnd
import com.example.ui.theme.LumeHeroLightMid
import com.example.ui.theme.LumeHeroLightSecondaryBg
import com.example.ui.theme.LumeHeroLightSpan
import com.example.ui.theme.LumeHeroLightStart
import com.example.ui.theme.LumeHeroLightSub
import com.example.ui.theme.LumeHeroLightTitle
import com.example.ui.theme.LumePlum
import com.example.ui.theme.LumePlumTextDark
import com.example.ui.theme.LumeTextPrimaryLight
import com.example.ui.theme.LumeWhite

/**
 * Official LUME logo mark inside a warm cream (#FAF4F0) rounded frame
 * for clean contrast in both light and dark modes.
 */
@Composable
fun LumeLogoMark(
    size: Dp = 42.dp,
    modifier: Modifier = Modifier
) {
    val isDark = LocalLumeThemeExtras.current.isDark
    Surface(
        modifier = modifier
            .size(size)
            .semantics { contentDescription = "LUME" },
        shape = RoundedCornerShape(size * 0.28f),
        color = LumeCream,
        border = BorderStroke(
            width = 1.dp,
            color = if (isDark) LumeWhite.copy(alpha = 0.22f) else LumeBorderLight
        )
    ) {
        Image(
            painter = painterResource(id = R.drawable.lume_logo_mark),
            contentDescription = "LUME",
            contentScale = ContentScale.Fit,
            modifier = Modifier
                .fillMaxSize()
                .padding(size * 0.08f)
        )
    }
}

@Composable
fun LumeWordmarkHeader(
    showSlogan: Boolean = false,
    modifier: Modifier = Modifier
) {
    val s = lumeStrings()
    Row(
        modifier = modifier,
        verticalAlignment = Alignment.CenterVertically
    ) {
        LumeLogoMark(size = 42.dp)
        Spacer(Modifier.width(12.dp))
        Column {
            Text(
                text = s.wordmark.uppercase(),
                style = MaterialTheme.typography.headlineMedium.copy(
                    fontWeight = FontWeight.Bold,
                    letterSpacing = 2.0.sp
                ),
                color = MaterialTheme.colorScheme.onBackground
            )
            if (showSlogan) {
                Text(
                    text = s.slogan,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

/**
 * Lume v0.4 Hero Banner replicating `.hero` in style.css:
 * - Light: deep plum diagonal gradient (#3D1127 -> #64173C -> #9A2C4C)
 * - Dark: charcoal gray gradient (#28292D -> #343538 -> #414144) with subtle border
 * - Right side: decorative ribbons + angled tomato can (`hero_can`) + white scanner reticle
 */
@Composable
fun LumeHeroCard(
    onScanBarcodeClick: () -> Unit,
    onScanOcrClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val s = lumeStrings()
    val isDark = LocalLumeThemeExtras.current.isDark

    val bgBrush = if (isDark) {
        Brush.linearGradient(listOf(LumeHeroDarkStart, LumeHeroDarkMid, LumeHeroDarkEnd))
    } else {
        Brush.linearGradient(listOf(LumeHeroLightStart, LumeHeroLightMid, LumeHeroLightEnd))
    }
    val titleColor = if (isDark) LumeHeroDarkTitle else LumeHeroLightTitle
    val spanColor = if (isDark) LumeHeroDarkSpan else LumeHeroLightSpan
    val subColor = if (isDark) LumeHeroDarkSub else LumeHeroLightSub
    val borderStroke = if (isDark) BorderStroke(1.dp, LumeWhite.copy(alpha = 0.09f)) else null

    val line1 = if (s.language == AppLanguage.EN) "Read the label.\n" else "Lê o rótulo.\n"
    val line2 = if (s.language == AppLanguage.EN) "See the truth." else "Vê a verdade."
    val heroSubtitle = if (s.language == AppLanguage.EN) {
        "Scan a barcode or ingredient list to understand every additive in plain language."
    } else {
        "Digitaliza o código de barras ou o rótulo e percebe cada ingrediente em linguagem simples."
    }
    val primaryLabel = if (s.language == AppLanguage.EN) "Barcode" else "Ler código"
    val secondaryLabel = if (s.language == AppLanguage.EN) "Label OCR" else "Ler rótulo"

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(26.dp)),
        shape = RoundedCornerShape(26.dp),
        color = Color.Transparent,
        border = borderStroke,
        shadowElevation = if (isDark) 4.dp else 8.dp
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(bgBrush)
        ) {
            // Subtle decorative diagonal ribbons on the right side (matching .ribbons)
            Canvas(
                modifier = Modifier
                    .matchParentSize()
            ) {
                val w = size.width
                val h = size.height
                val ribbonAlpha = if (isDark) 0.14f else 0.20f

                val p1 = Path().apply {
                    moveTo(w * 0.58f, 0f)
                    lineTo(w * 0.80f, 0f)
                    lineTo(w * 0.62f, h)
                    lineTo(w * 0.42f, h)
                    close()
                }
                drawPath(
                    path = p1,
                    color = (if (isDark) LumeHeroDarkSpan else LumeFlameOrange).copy(alpha = ribbonAlpha * 0.6f)
                )

                val p2 = Path().apply {
                    moveTo(w * 0.78f, 0f)
                    lineTo(w, 0f)
                    lineTo(w, h)
                    lineTo(w * 0.64f, h)
                    close()
                }
                drawPath(
                    path = p2,
                    color = (if (isDark) LumeWhite else LumeFlameCoral).copy(alpha = ribbonAlpha * 0.45f)
                )
            }

            // Right-side tomato can artwork + corner scanner reticle (.art + .frame)
            Box(
                modifier = Modifier
                    .align(Alignment.CenterEnd)
                    .padding(end = 6.dp, bottom = 54.dp, top = 8.dp)
                    .size(width = 148.dp, height = 160.dp),
                contentAlignment = Alignment.Center
            ) {
                Image(
                    painter = painterResource(id = R.drawable.hero_can),
                    contentDescription = if (s.language == AppLanguage.EN) {
                        "Illustrative food can with barcode"
                    } else {
                        "Lata ilustrativa com código de barras"
                    },
                    contentScale = ContentScale.Fit,
                    modifier = Modifier.fillMaxSize()
                )

                // Corner scanner frame + scan line
                Canvas(
                    modifier = Modifier
                        .fillMaxWidth(0.76f)
                        .fillMaxHeight(0.50f)
                ) {
                    val strokeW = 3.2.dp.toPx()
                    val cornerLen = size.minDimension * 0.24f
                    val color = Color.White.copy(alpha = 0.94f)

                    // Horizontal scan laser line
                    drawLine(
                        color = color.copy(alpha = 0.85f),
                        start = Offset(0f, size.height / 2f),
                        end = Offset(size.width, size.height / 2f),
                        strokeWidth = 2.dp.toPx(),
                        cap = StrokeCap.Round
                    )

                    val stroke = Stroke(width = strokeW, cap = StrokeCap.Round)
                    // Top-left
                    drawPath(
                        Path().apply {
                            moveTo(0f, cornerLen)
                            lineTo(0f, 8f)
                            quadraticTo(0f, 0f, 8f, 0f)
                            lineTo(cornerLen, 0f)
                        },
                        color = color,
                        style = stroke
                    )
                    // Top-right
                    drawPath(
                        Path().apply {
                            moveTo(size.width - cornerLen, 0f)
                            lineTo(size.width - 8f, 0f)
                            quadraticTo(size.width, 0f, size.width, 8f)
                            lineTo(size.width, cornerLen)
                        },
                        color = color,
                        style = stroke
                    )
                    // Bottom-left
                    drawPath(
                        Path().apply {
                            moveTo(0f, size.height - cornerLen)
                            lineTo(0f, size.height - 8f)
                            quadraticTo(0f, size.height, 8f, size.height)
                            lineTo(cornerLen, size.height)
                        },
                        color = color,
                        style = stroke
                    )
                    // Bottom-right
                    drawPath(
                        Path().apply {
                            moveTo(size.width - cornerLen, size.height)
                            lineTo(size.width - 8f, size.height)
                            quadraticTo(size.width, size.height, size.width, size.height - 8f)
                            lineTo(size.width, size.height - cornerLen)
                        },
                        color = color,
                        style = stroke
                    )
                }
            }

            // Left copy + full-width bottom actions
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 22.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    text = buildAnnotatedString {
                        withStyle(SpanStyle(color = titleColor)) {
                            append(line1)
                        }
                        withStyle(SpanStyle(color = spanColor)) {
                            append(line2)
                        }
                    },
                    style = MaterialTheme.typography.headlineLarge.copy(
                        fontSize = 30.sp,
                        lineHeight = 33.sp,
                        fontWeight = FontWeight.Bold,
                        letterSpacing = (-1.1).sp
                    ),
                    modifier = Modifier.fillMaxWidth(0.63f)
                )

                Text(
                    text = heroSubtitle,
                    style = MaterialTheme.typography.bodySmall.copy(
                        fontSize = 13.sp,
                        lineHeight = 18.sp
                    ),
                    color = subColor,
                    modifier = Modifier.fillMaxWidth(0.59f)
                )

                Spacer(Modifier.height(4.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Button(
                        onClick = onScanBarcodeClick,
                        modifier = Modifier
                            .weight(1f)
                            .heightIn(min = 48.dp)
                            .testTag("hero_barcode_button"),
                        shape = RoundedCornerShape(14.dp),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = LumeFlameAmber,
                            contentColor = LumeTextPrimaryLight
                        ),
                        contentPadding = PaddingValues(horizontal = 12.dp, vertical = 10.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.QrCodeScanner,
                            contentDescription = null,
                            modifier = Modifier.size(18.dp)
                        )
                        Spacer(Modifier.width(6.dp))
                        Text(
                            text = primaryLabel,
                            style = MaterialTheme.typography.labelLarge.copy(
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 13.sp
                            ),
                            maxLines = 1
                        )
                    }

                    Button(
                        onClick = onScanOcrClick,
                        modifier = Modifier
                            .weight(1f)
                            .heightIn(min = 48.dp)
                            .testTag("hero_ocr_button"),
                        shape = RoundedCornerShape(14.dp),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = if (isDark) LumeHeroDarkSecondaryBg else LumeHeroLightSecondaryBg,
                            contentColor = if (isDark) LumeWhite else LumePlum
                        ),
                        border = if (isDark) BorderStroke(1.dp, LumeHeroDarkSecondaryBorder) else null,
                        contentPadding = PaddingValues(horizontal = 12.dp, vertical = 10.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Outlined.DocumentScanner,
                            contentDescription = null,
                            modifier = Modifier.size(18.dp)
                        )
                        Spacer(Modifier.width(6.dp))
                        Text(
                            text = secondaryLabel,
                            style = MaterialTheme.typography.labelLarge.copy(
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 13.sp
                            ),
                            maxLines = 1
                        )
                    }
                }
            }
        }
    }
}

/**
 * Alternating E-code pill matching Lume v0.4 `#list .tile .code` styles.
 */
@Composable
fun LumeCodePill(
    code: String,
    index: Int,
    modifier: Modifier = Modifier
) {
    val isDark = LocalLumeThemeExtras.current.isDark
    val slot = ((index % 3) + 3) % 3
    val bgColor = if (isDark) {
        LumeCodeBgDark
    } else {
        when (slot) {
            0 -> LumeCodeBgLight0
            1 -> LumeCodeBgLight1
            else -> LumeCodeBgLight2
        }
    }
    val fgColor = if (isDark) {
        when (slot) {
            0 -> LumeCodeFgDark0
            1 -> LumeCodeFgDark1
            else -> LumeCodeFgDark2
        }
    } else {
        when (slot) {
            0 -> LumeCodeFgLight0
            1 -> LumeCodeFgLight1
            else -> LumeCodeFgLight2
        }
    }

    Box(
        modifier = modifier
            .width(64.dp)
            .height(42.dp)
            .clip(RoundedCornerShape(10.dp))
            .background(bgColor),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = code,
            style = MaterialTheme.typography.labelLarge.copy(
                fontWeight = FontWeight.Bold,
                fontSize = 13.sp
            ),
            color = fgColor,
            maxLines = 1
        )
    }
}

/**
 * Primary CTA enforcing v0.4 styles and WCAG 2.1 AA contrast:
 * - Light: #42102B with white text
 * - Dark: #FFBF59 with #241B15 ink
 */
@Composable
fun LumePrimaryButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    testTag: String = "lume_primary_button",
    leadingIcon: (@Composable () -> Unit)? = null
) {
    Button(
        onClick = onClick,
        enabled = enabled,
        modifier = modifier
            .heightIn(min = 52.dp)
            .testTag(testTag),
        shape = RoundedCornerShape(14.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = MaterialTheme.colorScheme.primary,
            contentColor = MaterialTheme.colorScheme.onPrimary,
            disabledContainerColor = MaterialTheme.colorScheme.primary.copy(alpha = 0.35f),
            disabledContentColor = MaterialTheme.colorScheme.onPrimary.copy(alpha = 0.6f)
        ),
        contentPadding = PaddingValues(horizontal = 20.dp, vertical = 12.dp)
    ) {
        if (leadingIcon != null) {
            leadingIcon()
            Spacer(Modifier.width(8.dp))
        }
        Text(
            text = text,
            style = MaterialTheme.typography.labelLarge.copy(fontWeight = FontWeight.SemiBold)
        )
    }
}

/**
 * Subtle warm flame accent strip (Plum -> Coral -> Orange -> Amber) echoing the LUME logo mark.
 */
@Composable
fun LumeFlameDivider(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(3.dp)
            .background(
                brush = Brush.horizontalGradient(
                    colors = listOf(LumePlum, LumeFlameCoral, LumeFlameOrange, LumeFlameAmber)
                ),
                shape = RoundedCornerShape(999.dp)
            )
    )
}

/**
 * Educational notice banner styled after Lume v0.4 `.notice`:
 * soft neutral background with a bold 4.dp orange left accent bar (#FF7627).
 */
@Composable
fun EducationalDisclaimerBanner(modifier: Modifier = Modifier) {
    val s = lumeStrings()
    val extras = LocalLumeThemeExtras.current
    Surface(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp)),
        shape = RoundedCornerShape(16.dp),
        color = extras.softSurface
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(IntrinsicSize.Min)
        ) {
            Box(
                modifier = Modifier
                    .width(4.dp)
                    .fillMaxHeight()
                    .background(LumeFlameOrange)
            )
            Row(
                modifier = Modifier
                    .weight(1f)
                    .padding(14.dp),
                verticalAlignment = Alignment.Top,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Icon(
                    imageVector = Icons.Outlined.Info,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.size(18.dp).padding(top = 1.dp)
                )
                Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Text(
                        text = s.educationalDisclaimer,
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Outlined.VerifiedUser,
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.onSurfaceVariant,
                            modifier = Modifier.size(14.dp)
                        )
                        Text(
                            text = s.odblAttribution,
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }
    }
}

/**
 * Warm amber pill badge using dark ink for WCAG AAA contrast.
 */
@Composable
fun LumeAccentBadge(
    text: String,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .background(LumeFlameAmber, RoundedCornerShape(999.dp))
            .padding(horizontal = 10.dp, vertical = 4.dp)
    ) {
        Text(
            text = text,
            style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.SemiBold),
            color = LumePlumTextDark
        )
    }
}
