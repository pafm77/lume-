package com.example.ui.screens

import androidx.compose.animation.AnimatedContent
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.QrCodeScanner
import androidx.compose.material.icons.rounded.Science
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.domain.model.AppLanguage
import com.example.i18n.lumeStrings
import com.example.ui.components.LumeFlameDivider
import com.example.ui.components.LumePrimaryButton
import com.example.ui.components.LumeWordmarkHeader
import com.example.ui.theme.LumeBorderLight
import com.example.ui.theme.LumeCream
import com.example.ui.theme.LumeFlameAmber
import com.example.ui.theme.LumeFlameOrange
import com.example.ui.theme.LumePlum
import com.example.ui.theme.LumePlumTextDark

private data class OnboardStep(
    val icon: ImageVector,
    val title: String,
    val body: String
)

@Composable
fun OnboardingScreen(
    language: AppLanguage,
    onLanguageChange: (AppLanguage) -> Unit,
    onFinish: () -> Unit
) {
    val s = lumeStrings()
    val steps = listOf(
        OnboardStep(Icons.Rounded.QrCodeScanner, s.onboardTitle1, s.onboardBody1),
        OnboardStep(Icons.Rounded.Science, s.onboardTitle2, s.onboardBody2),
        OnboardStep(Icons.Rounded.Lock, s.onboardTitle3, s.onboardBody3)
    )
    var currentStep by remember { mutableIntStateOf(0) }

    Surface(
        modifier = Modifier.fillMaxSize(),
        color = MaterialTheme.colorScheme.background
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .windowInsetsPadding(WindowInsets.safeDrawing),
            contentAlignment = Alignment.Center
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 560.dp)
                    .padding(horizontal = 24.dp, vertical = 20.dp),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                // Top bar: Wordmark + Language toggle + Skip
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    LumeWordmarkHeader(showSlogan = false)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                        FilterChip(
                            selected = language == AppLanguage.PT,
                            onClick = { onLanguageChange(AppLanguage.PT) },
                            label = { Text("PT") },
                            modifier = Modifier.testTag("onboard_lang_pt"),
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = LumeFlameAmber,
                                selectedLabelColor = LumePlumTextDark
                            )
                        )
                        FilterChip(
                            selected = language == AppLanguage.EN,
                            onClick = { onLanguageChange(AppLanguage.EN) },
                            label = { Text("EN") },
                            modifier = Modifier.testTag("onboard_lang_en"),
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = LumeFlameAmber,
                                selectedLabelColor = LumePlumTextDark
                            )
                        )
                    }
                }

                // Center animated card
                AnimatedContent(
                    targetState = currentStep,
                    label = "onboard_step"
                ) { stepIdx ->
                    val step = steps[stepIdx]
                    Column(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(20.dp)
                    ) {
                        if (stepIdx == 0) {
                            Surface(
                                modifier = Modifier.size(190.dp),
                                shape = RoundedCornerShape(36.dp),
                                color = LumeCream,
                                border = BorderStroke(1.5.dp, LumeBorderLight),
                                shadowElevation = 4.dp
                            ) {
                                Image(
                                    painter = painterResource(id = R.drawable.lume_logo_full),
                                    contentDescription = "LUME — ${s.slogan}",
                                    contentScale = ContentScale.Fit,
                                    modifier = Modifier.fillMaxSize().padding(10.dp)
                                )
                            }
                        } else {
                            Surface(
                                modifier = Modifier.size(120.dp),
                                shape = RoundedCornerShape(32.dp),
                                color = LumePlum,
                                border = BorderStroke(2.dp, LumeFlameOrange.copy(alpha = 0.7f))
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Icon(
                                        imageVector = step.icon,
                                        contentDescription = null,
                                        tint = LumeFlameAmber,
                                        modifier = Modifier.size(54.dp)
                                    )
                                }
                            }
                        }
                        LumeFlameDivider(modifier = Modifier.width(88.dp))
                        Text(
                            text = step.title,
                            style = MaterialTheme.typography.displaySmall,
                            color = MaterialTheme.colorScheme.onBackground,
                            textAlign = TextAlign.Center
                        )
                        Text(
                            text = step.body,
                            style = MaterialTheme.typography.bodyLarge,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            textAlign = TextAlign.Center
                        )
                    }
                }

                // Bottom dots + CTA
                Column(
                    modifier = Modifier.fillMaxWidth(),
                    verticalArrangement = Arrangement.spacedBy(16.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text(
                        text = s.slogan,
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        steps.indices.forEach { i ->
                            val active = i == currentStep
                            Box(
                                modifier = Modifier
                                    .height(8.dp)
                                    .width(if (active) 28.dp else 8.dp)
                                    .clip(CircleShape)
                                    .background(
                                        if (active) MaterialTheme.colorScheme.onBackground
                                        else MaterialTheme.colorScheme.outline
                                    )
                            )
                        }
                    }

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        TextButton(
                            onClick = onFinish,
                            modifier = Modifier.testTag("onboard_skip_button")
                        ) {
                            Text(s.onboardSkip, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }

                        LumePrimaryButton(
                            text = if (currentStep < steps.lastIndex) s.onboardNext else s.onboardStart,
                            onClick = {
                                if (currentStep < steps.lastIndex) currentStep++ else onFinish()
                            },
                            testTag = "onboard_next_button",
                            leadingIcon = if (currentStep < steps.lastIndex) {
                                { Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, modifier = Modifier.size(18.dp)) }
                            } else null
                        )
                    }
                    Spacer(Modifier.height(4.dp))
                }
            }
        }
    }
}
