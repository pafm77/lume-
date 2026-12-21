package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.CompareArrows
import androidx.compose.material.icons.outlined.CloudUpload
import androidx.compose.material.icons.outlined.FavoriteBorder
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.ChevronRight
import androidx.compose.material.icons.rounded.Favorite
import androidx.compose.material.icons.rounded.SearchOff
import androidx.compose.material.icons.rounded.WifiOff
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import com.example.domain.model.Additive
import com.example.domain.model.AppLanguage
import com.example.domain.model.FoodProduct
import com.example.i18n.lumeStrings
import com.example.ui.ProductLoadState
import com.example.ui.components.AdditiveStatusPill
import com.example.ui.components.CombinedScoreCard
import com.example.ui.components.EducationalDisclaimerBanner
import com.example.ui.components.LumeCodePill
import com.example.ui.components.LumePrimaryButton
import com.example.ui.components.NutriScoreBreakdownCard
import com.example.ui.components.PersonalizedAlertCard

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ProductResultScreen(
    state: ProductLoadState,
    kidsMode: Boolean,
    onBack: () -> Unit,
    onToggleFavorite: (FoodProduct) -> Unit,
    onAddToCompare: (FoodProduct) -> Unit,
    onOpenAdditive: (Additive) -> Unit,
    onOpenAlternatives: (FoodProduct) -> Unit,
    onOpenContribute: (String) -> Unit
) {
    val s = lumeStrings()

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = if (state is ProductLoadState.Loaded) state.product.name else s.wordmark,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                },
                navigationIcon = {
                    IconButton(onClick = onBack, modifier = Modifier.testTag("product_back_button")) {
                        Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = s.backContentDesc)
                    }
                },
                actions = {
                    if (state is ProductLoadState.Loaded) {
                        val product = state.product
                        IconButton(
                            onClick = { onAddToCompare(product) },
                            modifier = Modifier.testTag("product_compare_button")
                        ) {
                            Icon(Icons.AutoMirrored.Rounded.CompareArrows, contentDescription = s.addToCompare)
                        }
                        IconButton(
                            onClick = { onToggleFavorite(product) },
                            modifier = Modifier.testTag("product_favorite_button")
                        ) {
                            Icon(
                                imageVector = if (product.isFavorite) Icons.Rounded.Favorite else Icons.Outlined.FavoriteBorder,
                                contentDescription = s.favoriteContentDesc
                            )
                        }
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = MaterialTheme.colorScheme.background)
            )
        }
    ) { padding ->
        when (state) {
            ProductLoadState.Idle, ProductLoadState.Loading -> {
                Box(
                    modifier = Modifier.fillMaxSize().padding(padding),
                    contentAlignment = Alignment.Center
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        CircularProgressIndicator(color = MaterialTheme.colorScheme.primary)
                        Text(s.loadingText, style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }

            is ProductLoadState.NotFound -> {
                Box(modifier = Modifier.fillMaxSize().padding(padding).padding(24.dp), contentAlignment = Alignment.Center) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(14.dp)) {
                        Icon(Icons.Rounded.SearchOff, contentDescription = null, modifier = Modifier.size(56.dp), tint = MaterialTheme.colorScheme.onSurfaceVariant)
                        Text(s.productNotFound, style = MaterialTheme.typography.headlineSmall)
                        Text(
                            text = "${state.barcode}\n\n${s.productNotFoundHint}",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        LumePrimaryButton(
                            text = s.contributeProduct,
                            onClick = { onOpenContribute(state.barcode) },
                            testTag = "not_found_contribute_button",
                            leadingIcon = { Icon(Icons.Outlined.CloudUpload, contentDescription = null) },
                            modifier = Modifier.fillMaxWidth()
                        )
                    }
                }
            }

            is ProductLoadState.Error -> {
                Box(modifier = Modifier.fillMaxSize().padding(padding).padding(24.dp), contentAlignment = Alignment.Center) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        Icon(Icons.Rounded.WifiOff, contentDescription = null, modifier = Modifier.size(52.dp), tint = MaterialTheme.colorScheme.onSurfaceVariant)
                        Text(
                            text = if (s.language == AppLanguage.EN) state.messageEn else state.messagePt,
                            style = MaterialTheme.typography.bodyLarge
                        )
                        OutlinedButton(onClick = onBack) { Text(s.backContentDesc) }
                    }
                }
            }

            is ProductLoadState.Loaded -> {
                val product = state.product
                LazyColumn(
                    modifier = Modifier.fillMaxSize().padding(padding),
                    contentPadding = PaddingValues(horizontal = 16.dp, vertical = 12.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    // Header card with product photo & brand
                    item {
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(24.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
                        ) {
                            Row(
                                modifier = Modifier.padding(16.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(14.dp)
                            ) {
                                if (!product.imageUrl.isNullOrBlank()) {
                                    AsyncImage(
                                        model = product.imageUrl,
                                        contentDescription = product.name,
                                        contentScale = ContentScale.Crop,
                                        modifier = Modifier
                                            .size(84.dp)
                                            .clip(RoundedCornerShape(18.dp))
                                    )
                                }
                                Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                    Text(
                                        text = product.brand,
                                        style = MaterialTheme.typography.labelMedium,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                    Text(
                                        text = product.name,
                                        style = MaterialTheme.typography.headlineSmall
                                    )
                                    val meta = listOfNotNull(product.quantity, product.categoryName).joinToString(" • ")
                                    if (meta.isNotBlank()) {
                                        Text(
                                            text = meta,
                                            style = MaterialTheme.typography.bodySmall,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                }
                            }
                        }
                    }

                    // Side-by-side Nutri-Score + NOVA (no opaque global score)
                    item {
                        CombinedScoreCard(nutriScore = product.nutriScore, nova = product.nova)
                    }

                    // Personalized Alerts (allergens, intolerances, diets, kids, pregnancy)
                    if (product.personalizedAlerts.isNotEmpty()) {
                        item {
                            Text(
                                text = s.personalizedAlertsTitle,
                                style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold)
                            )
                        }
                        items(product.personalizedAlerts, key = { it.id }) { alert ->
                            PersonalizedAlertCard(alert = alert)
                        }
                    }

                    // Healthier Alternatives CTA (only for Open Food Facts products with a category)
                    if (!product.isFromOcr && !product.categoryTag.isNullOrBlank()) {
                        item {
                            LumePrimaryButton(
                                text = s.healthierAlternativesButton,
                                onClick = { onOpenAlternatives(product) },
                                testTag = "open_alternatives_button",
                                leadingIcon = { Icon(Icons.Rounded.AutoAwesome, contentDescription = null, modifier = Modifier.size(18.dp)) },
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                    }

                    // Interactive Additives list
                    item {
                        Text(
                            text = "${s.additivesFoundTitle} (${product.matchedAdditives.size})",
                            style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold)
                        )
                    }

                    if (product.matchedAdditives.isEmpty()) {
                        item {
                            Surface(
                                modifier = Modifier.fillMaxWidth(),
                                shape = RoundedCornerShape(16.dp),
                                color = MaterialTheme.colorScheme.surfaceContainer
                            ) {
                                Text(
                                    text = s.noAdditivesMatched,
                                    modifier = Modifier.padding(14.dp),
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }
                    } else {
                        itemsIndexed(product.matchedAdditives, key = { _, it -> it.code }) { idx, additive ->
                            Card(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable { onOpenAdditive(additive) }
                                    .testTag("additive_item_${additive.code}"),
                                shape = RoundedCornerShape(18.dp),
                                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.7f))
                            ) {
                                Row(
                                    modifier = Modifier.padding(14.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                                ) {
                                    LumeCodePill(code = additive.code, index = idx)
                                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                        Row(
                                            verticalAlignment = Alignment.CenterVertically,
                                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                                        ) {
                                            Text(
                                                text = additive.displayName(s.language),
                                                style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold),
                                                maxLines = 1,
                                                overflow = TextOverflow.Ellipsis,
                                                modifier = Modifier.weight(1f, fill = false)
                                            )
                                            AdditiveStatusPill(status = additive.parsedStatus())
                                        }
                                        Text(
                                            text = additive.displaySummary(s.language, kidsMode),
                                            style = MaterialTheme.typography.bodySmall,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                                            maxLines = 2,
                                            overflow = TextOverflow.Ellipsis
                                        )
                                    }
                                    Icon(
                                        imageVector = Icons.Rounded.ChevronRight,
                                        contentDescription = null,
                                        tint = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                            }
                        }
                    }

                    // Nutri-Score 2023 component breakdown
                    if (product.nutriScore.components.isNotEmpty()) {
                        item {
                            NutriScoreBreakdownCard(result = product.nutriScore)
                        }
                    }

                    // Full ingredients text
                    if (product.ingredientsText.isNotBlank()) {
                        item {
                            Card(
                                modifier = Modifier.fillMaxWidth(),
                                shape = RoundedCornerShape(20.dp),
                                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
                            ) {
                                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                                    Text(
                                        text = s.ingredientsTitle,
                                        style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold)
                                    )
                                    Text(
                                        text = product.ingredientsText,
                                        style = MaterialTheme.typography.bodyMedium,
                                        color = MaterialTheme.colorScheme.onSurface
                                    )
                                }
                            }
                        }
                    }

                    // Limitations & scientific transparency card
                    item {
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(20.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer)
                        ) {
                            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                Text(
                                    text = s.limitationsTitle,
                                    style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold)
                                )
                                Text(
                                    text = s.nutriScoreLimitations,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                                Text(
                                    text = s.novaLimitations,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }
                    }

                    // Contribute / report incorrect data button
                    if (!product.isFromOcr) {
                        item {
                            OutlinedButton(
                                onClick = { onOpenContribute(product.barcode) },
                                modifier = Modifier.fillMaxWidth().height(50.dp).testTag("result_contribute_button"),
                                shape = RoundedCornerShape(16.dp)
                            ) {
                                Icon(Icons.Outlined.CloudUpload, contentDescription = null, modifier = Modifier.size(18.dp))
                                Spacer(Modifier.width(8.dp))
                                Text(s.contributeProduct)
                            }
                        }
                    }

                    item {
                        EducationalDisclaimerBanner()
                    }
                }
            }
        }
    }
}
