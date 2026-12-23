package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ChevronRight
import androidx.compose.material.icons.rounded.Clear
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Tab
import androidx.compose.material3.TabRow
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.domain.model.Additive
import com.example.domain.model.AdditiveStatus
import com.example.domain.model.FoodProduct
import com.example.i18n.lumeStrings
import com.example.ui.ProductSearchState
import com.example.ui.components.AdditiveStatusPill
import com.example.ui.components.EducationalDisclaimerBanner
import com.example.ui.components.LocalFloatingNavBottomPadding
import com.example.ui.components.LumeCodePill
import com.example.ui.components.LumePrimaryButton
import com.example.ui.theme.LumeFlameAmber
import com.example.ui.theme.LumePlumTextDark

private enum class AdditiveFilter { ALL, CAUTION, KIDS, PREGNANCY }

@Composable
fun SearchScreen(
    additives: List<Additive>,
    kidsMode: Boolean,
    productSearchState: ProductSearchState,
    onSearchProducts: (String) -> Unit,
    onOpenAdditive: (Additive) -> Unit,
    onOpenProduct: (FoodProduct) -> Unit
) {
    val s = lumeStrings()
    var tab by remember { mutableIntStateOf(0) }
    var query by remember { mutableStateOf("") }
    var filter by remember { mutableStateOf(AdditiveFilter.ALL) }

    androidx.compose.runtime.LaunchedEffect(query, tab) {
        if (tab == 0 && query.trim().length >= 2) {
            kotlinx.coroutines.delay(350)
            onSearchProducts(query)
        }
    }

    val filteredAdditives = remember(additives, query, filter, s.language) {
        val q = query.trim().lowercase()
        additives.filter { a ->
            val matchesFilter = when (filter) {
                AdditiveFilter.ALL -> true
                AdditiveFilter.CAUTION -> a.parsedStatus() == AdditiveStatus.CAUTION
                AdditiveFilter.KIDS -> a.kidsWarningPt != null || a.isSouthamptonSix
                AdditiveFilter.PREGNANCY -> a.pregnancyWarningPt != null
            }
            val matchesQuery = q.isEmpty() ||
                a.code.lowercase().contains(q) ||
                a.namePt.lowercase().contains(q) ||
                a.nameEn.lowercase().contains(q) ||
                a.categoryPt.lowercase().contains(q) ||
                a.categoryEn.lowercase().contains(q) ||
                a.aliases.any { it.lowercase().contains(q) }
            matchesFilter && matchesQuery
        }
    }

    Column(modifier = Modifier.fillMaxSize()) {
        Column(
            modifier = Modifier.padding(horizontal = 16.dp, vertical = 14.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text(
                text = s.navSearch,
                style = MaterialTheme.typography.headlineMedium.copy(fontWeight = FontWeight.SemiBold)
            )
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                placeholder = { Text(s.searchPlaceholder) },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null) },
                trailingIcon = {
                    if (query.isNotEmpty()) {
                        IconButton(onClick = { query = "" }) {
                            Icon(Icons.Rounded.Clear, contentDescription = "Clear")
                        }
                    }
                },
                singleLine = true,
                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                keyboardActions = KeyboardActions(onSearch = {
                    if (tab == 0 && query.trim().length >= 2) onSearchProducts(query)
                }),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth().testTag("search_input")
            )
            TabRow(selectedTabIndex = tab) {
                Tab(
                    selected = tab == 0,
                    onClick = { tab = 0 },
                    text = { Text(s.tabProducts) },
                    modifier = Modifier.testTag("search_tab_products")
                )
                Tab(
                    selected = tab == 1,
                    onClick = { tab = 1 },
                    text = { Text("${s.tabAdditives} (${additives.size})") },
                    modifier = Modifier.testTag("search_tab_additives")
                )
            }
        }

        if (tab == 1) {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(
                    start = 16.dp,
                    top = 8.dp,
                    end = 16.dp,
                    bottom = 16.dp + LocalFloatingNavBottomPadding.current
                ),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                item {
                    Row(
                        modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        val chips = listOf(
                            AdditiveFilter.ALL to s.filterAll,
                            AdditiveFilter.CAUTION to s.filterCaution,
                            AdditiveFilter.KIDS to s.filterKids,
                            AdditiveFilter.PREGNANCY to s.filterPregnancy
                        )
                        chips.forEach { (f, label) ->
                            FilterChip(
                                selected = filter == f,
                                onClick = { filter = f },
                                label = { Text(label) },
                                colors = FilterChipDefaults.filterChipColors(
                                    selectedContainerColor = LumeFlameAmber,
                                    selectedLabelColor = LumePlumTextDark
                                )
                            )
                        }
                    }
                }

                itemsIndexed(filteredAdditives, key = { _, it -> it.code }) { idx, additive ->
                    Card(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable { onOpenAdditive(additive) }
                            .testTag("search_additive_${additive.code}"),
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
                                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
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
                            Icon(Icons.Rounded.ChevronRight, contentDescription = null, tint = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                    }
                }

                item {
                    EducationalDisclaimerBanner(modifier = Modifier.padding(top = 6.dp))
                }
            }
        } else {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(
                    start = 16.dp,
                    top = 10.dp,
                    end = 16.dp,
                    bottom = 16.dp + LocalFloatingNavBottomPadding.current
                ),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                item {
                    LumePrimaryButton(
                        text = s.lookupButton,
                        onClick = { onSearchProducts(query) },
                        enabled = query.trim().length >= 2,
                        testTag = "search_online_button",
                        modifier = Modifier.fillMaxWidth()
                    )
                }
                when (productSearchState) {
                    ProductSearchState.Idle -> {}
                    ProductSearchState.Loading -> item {
                        Row(modifier = Modifier.fillMaxWidth().padding(24.dp), horizontalArrangement = Arrangement.Center) {
                            CircularProgressIndicator()
                        }
                    }
                    is ProductSearchState.Error -> item {
                        Text(productSearchState.message, color = MaterialTheme.colorScheme.error)
                    }
                    is ProductSearchState.Loaded -> {
                        items(productSearchState.items, key = { it.barcode }) { p ->
                            ProductSummaryRow(product = p, onClick = { onOpenProduct(p) })
                        }
                    }
                }
            }
        }
    }
}
