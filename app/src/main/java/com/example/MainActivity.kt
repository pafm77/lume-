package com.example

import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.CompareArrows
import androidx.compose.material.icons.automirrored.rounded.CompareArrows
import androidx.compose.material.icons.outlined.Person
import androidx.compose.material.icons.outlined.QrCodeScanner
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material.icons.rounded.QrCodeScanner
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.NavigationRailItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.example.domain.model.ThemeMode
import com.example.i18n.LocalLumeStrings
import com.example.i18n.lumeStrings
import com.example.i18n.stringsFor
import com.example.ui.LumeViewModel
import com.example.ui.ProductLoadState
import com.example.ui.screens.AdditiveDetailScreen
import com.example.ui.screens.AlternativesScreen
import com.example.ui.screens.CompareScreen
import com.example.ui.screens.ContributeScreen
import com.example.ui.screens.OnboardingScreen
import com.example.ui.screens.ProductResultScreen
import com.example.ui.screens.ProfileScreen
import com.example.ui.screens.ScannerScreen
import com.example.ui.screens.SearchScreen
import com.example.ui.screens.SettingsScreen
import com.example.ui.components.FloatingNavDestination
import com.example.ui.components.LocalFloatingNavBottomPadding
import com.example.ui.components.LumeFloatingBottomBar
import com.example.ui.theme.LumeFlameAmber
import com.example.ui.theme.LumePlumTextDark
import com.example.ui.theme.LumeTheme

object LumeRoutes {
    const val SCAN = "scan"
    const val SEARCH = "search"
    const val COMPARE = "compare"
    const val PROFILE = "profile"
    const val SETTINGS = "settings"
    const val PRODUCT_RESULT = "product_result"
    const val ALTERNATIVES = "alternatives"
    const val ADDITIVE_DETAIL = "additive_detail/{code}"
    const val CONTRIBUTE = "contribute?barcode={barcode}"

    fun additiveDetail(code: String) = "additive_detail/${Uri.encode(code)}"
    fun contribute(barcode: String = "") = "contribute?barcode=${Uri.encode(barcode)}"
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        val appContainer = (application as LumeApplication).container
        setContent {
            val vm: LumeViewModel = viewModel(
                factory = LumeViewModel.factory(
                    productRepository = appContainer.productRepository,
                    preferencesRepository = appContainer.preferencesRepository
                )
            )
            LumeApp(viewModel = vm)
        }
    }
}

@Composable
fun LumeApp(viewModel: LumeViewModel) {
    val profile by viewModel.profile.collectAsStateWithLifecycle()
    val systemDark = isSystemInDarkTheme()
    val darkTheme = when (profile.themeMode) {
        ThemeMode.SYSTEM -> systemDark
        ThemeMode.LIGHT -> false
        ThemeMode.DARK -> true
    }
    val strings = remember(profile.language) { stringsFor(profile.language) }

    CompositionLocalProvider(LocalLumeStrings provides strings) {
        LumeTheme(darkTheme = darkTheme, fontScale = profile.fontScale) {
            if (!profile.onboardingCompleted) {
                OnboardingScreen(
                    language = profile.language,
                    onLanguageChange = viewModel::setLanguage,
                    onFinish = viewModel::completeOnboarding
                )
            } else {
                LumeMainShell(viewModel = viewModel)
            }
        }
    }
}

@Composable
private fun LumeMainShell(viewModel: LumeViewModel) {
    val s = lumeStrings()
    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route

    val profile by viewModel.profile.collectAsStateWithLifecycle()
    val history by viewModel.history.collectAsStateWithLifecycle()
    val productState by viewModel.productState.collectAsStateWithLifecycle()
    val alternativesState by viewModel.alternativesState.collectAsStateWithLifecycle()
    val searchState by viewModel.productSearchState.collectAsStateWithLifecycle()
    val contributionState by viewModel.contributionState.collectAsStateWithLifecycle()
    val compareA by viewModel.compareBarcodeA.collectAsStateWithLifecycle()
    val compareB by viewModel.compareBarcodeB.collectAsStateWithLifecycle()
    val snackbarMsg by viewModel.snackbarMessage.collectAsStateWithLifecycle()

    val snackbarHostState = remember { SnackbarHostState() }
    LaunchedEffect(snackbarMsg) {
        snackbarMsg?.let {
            snackbarHostState.showSnackbar(it)
            viewModel.clearSnackbar()
        }
    }

    val navItems = listOf(
        FloatingNavDestination(LumeRoutes.SCAN, s.navScan, Icons.Rounded.QrCodeScanner, Icons.Outlined.QrCodeScanner),
        FloatingNavDestination(LumeRoutes.SEARCH, s.navSearch, Icons.Rounded.Search, Icons.Outlined.Search),
        FloatingNavDestination(LumeRoutes.COMPARE, s.navCompare, Icons.AutoMirrored.Rounded.CompareArrows, Icons.AutoMirrored.Outlined.CompareArrows),
        FloatingNavDestination(LumeRoutes.PROFILE, s.navProfile, Icons.Rounded.Person, Icons.Outlined.Person),
        FloatingNavDestination(LumeRoutes.SETTINGS, s.navSettings, Icons.Rounded.Settings, Icons.Outlined.Settings)
    )
    val showTopLevelNav = currentRoute in navItems.map { it.route }

    val navigateTopLevel: (String) -> Unit = { route ->
        navController.navigate(route) {
            popUpTo(LumeRoutes.SCAN) { saveState = true }
            launchSingleTop = true
            restoreState = true
        }
    }

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val useRail = maxWidth >= 600.dp
        val floatingBottomPadding = if (showTopLevelNav && !useRail) 96.dp else 0.dp

        CompositionLocalProvider(LocalFloatingNavBottomPadding provides floatingBottomPadding) {
            Scaffold(
                snackbarHost = {
                    SnackbarHost(
                        hostState = snackbarHostState,
                        modifier = Modifier.padding(bottom = if (showTopLevelNav && !useRail) 84.dp else 0.dp)
                    )
                },
                contentWindowInsets = WindowInsets.safeDrawing
            ) { innerPadding ->
                Box(modifier = Modifier.fillMaxSize().padding(top = innerPadding.calculateTopPadding())) {
                    Row(modifier = Modifier.fillMaxSize()) {
                        if (showTopLevelNav && useRail) {
                            NavigationRail(
                                containerColor = MaterialTheme.colorScheme.surfaceContainerLow
                            ) {
                                navItems.forEach { item ->
                                    val selected = currentRoute == item.route
                                    NavigationRailItem(
                                        selected = selected,
                                        onClick = { navigateTopLevel(item.route) },
                                        icon = {
                                            Icon(
                                                imageVector = if (selected) item.selectedIcon else item.unselectedIcon,
                                                contentDescription = item.label
                                            )
                                        },
                                        label = { Text(item.label) },
                                        colors = NavigationRailItemDefaults.colors(
                                            selectedIconColor = LumePlumTextDark,
                                            indicatorColor = LumeFlameAmber
                                        )
                                    )
                                }
                            }
                        }

                        Box(modifier = Modifier.weight(1f).fillMaxSize()) {
                            NavHost(
                                navController = navController,
                                startDestination = LumeRoutes.SCAN
                            ) {
                        composable(LumeRoutes.SCAN) {
                            ScannerScreen(
                                profile = profile,
                                history = history,
                                onScanBarcode = { code ->
                                    viewModel.scanBarcode(code) {
                                        navController.navigate(LumeRoutes.PRODUCT_RESULT)
                                    }
                                },
                                onAnalyzeOcr = { text ->
                                    viewModel.analyzeOcrIngredients(text) {
                                        navController.navigate(LumeRoutes.PRODUCT_RESULT)
                                    }
                                },
                                onOpenProduct = { product ->
                                    viewModel.openProduct(product) {
                                        navController.navigate(LumeRoutes.PRODUCT_RESULT)
                                    }
                                },
                                onOpenContribute = { code ->
                                    viewModel.resetContributionState()
                                    navController.navigate(LumeRoutes.contribute(code))
                                }
                            )
                        }

                        composable(LumeRoutes.SEARCH) {
                            SearchScreen(
                                additives = viewModel.additives,
                                kidsMode = profile.kidsMode,
                                productSearchState = searchState,
                                onSearchProducts = viewModel::searchProductsOnline,
                                onOpenAdditive = { additive ->
                                    navController.navigate(LumeRoutes.additiveDetail(additive.code))
                                },
                                onOpenProduct = { product ->
                                    viewModel.openProduct(product) {
                                        navController.navigate(LumeRoutes.PRODUCT_RESULT)
                                    }
                                }
                            )
                        }

                        composable(LumeRoutes.COMPARE) {
                            CompareScreen(
                                history = history,
                                selectedBarcodeA = compareA,
                                selectedBarcodeB = compareB,
                                onSelectA = viewModel::setCompareSlotA,
                                onSelectB = viewModel::setCompareSlotB,
                                onSwap = viewModel::swapCompareSlots
                            )
                        }

                        composable(LumeRoutes.PROFILE) {
                            ProfileScreen(
                                profile = profile,
                                onToggleAllergy = viewModel::toggleAllergy,
                                onToggleIntolerance = viewModel::toggleIntolerance,
                                onToggleDiet = viewModel::toggleDiet,
                                onSetKidsMode = viewModel::setKidsMode,
                                onSetPregnancyMode = viewModel::setPregnancyMode
                            )
                        }

                        composable(LumeRoutes.SETTINGS) {
                            SettingsScreen(
                                profile = profile,
                                onLanguageChange = viewModel::setLanguage,
                                onThemeChange = viewModel::setThemeMode,
                                onFontScaleChange = viewModel::setFontScale,
                                onClearData = viewModel::clearAllLocalData
                            )
                        }

                        composable(LumeRoutes.PRODUCT_RESULT) {
                            ProductResultScreen(
                                state = productState,
                                kidsMode = profile.kidsMode,
                                onBack = { navController.popBackStack() },
                                onToggleFavorite = viewModel::toggleFavorite,
                                onAddToCompare = { p ->
                                    viewModel.stageForComparison(p)
                                    navController.navigate(LumeRoutes.COMPARE) {
                                        popUpTo(LumeRoutes.SCAN) { saveState = true }
                                        launchSingleTop = true
                                    }
                                },
                                onOpenAdditive = { additive ->
                                    navController.navigate(LumeRoutes.additiveDetail(additive.code))
                                },
                                onOpenAlternatives = { product ->
                                    viewModel.loadAlternatives(product)
                                    navController.navigate(LumeRoutes.ALTERNATIVES)
                                },
                                onOpenContribute = { code ->
                                    viewModel.resetContributionState()
                                    navController.navigate(LumeRoutes.contribute(code))
                                }
                            )
                        }

                        composable(LumeRoutes.ALTERNATIVES) {
                            AlternativesScreen(
                                state = alternativesState,
                                onBack = { navController.popBackStack() },
                                onOpenProduct = { product ->
                                    viewModel.openProduct(product) {
                                        navController.navigate(LumeRoutes.PRODUCT_RESULT)
                                    }
                                }
                            )
                        }

                        composable(
                            route = LumeRoutes.ADDITIVE_DETAIL,
                            arguments = listOf(navArgument("code") { type = NavType.StringType })
                        ) { backStack ->
                            val code = backStack.arguments?.getString("code").orEmpty()
                            val additive = viewModel.findAdditive(code)
                            if (additive != null) {
                                AdditiveDetailScreen(
                                    additive = additive,
                                    kidsMode = profile.kidsMode,
                                    pregnancyMode = profile.pregnancyMode,
                                    onBack = { navController.popBackStack() }
                                )
                            } else {
                                LaunchedEffect(Unit) { navController.popBackStack() }
                            }
                        }

                        composable(
                            route = LumeRoutes.CONTRIBUTE,
                            arguments = listOf(navArgument("barcode") { type = NavType.StringType; defaultValue = "" })
                        ) { backStack ->
                            val initial = backStack.arguments?.getString("barcode").orEmpty()
                            ContributeScreen(
                                initialBarcode = initial,
                                state = contributionState,
                                onBack = { navController.popBackStack() },
                                onSubmit = viewModel::submitContribution
                            )
                        }
                    }
                        }
                    }

                    AnimatedVisibility(
                        visible = showTopLevelNav && !useRail,
                        enter = slideInVertically(initialOffsetY = { it }) + fadeIn(),
                        exit = slideOutVertically(targetOffsetY = { it }) + fadeOut(),
                        modifier = Modifier.align(Alignment.BottomCenter)
                    ) {
                        LumeFloatingBottomBar(
                            items = navItems,
                            currentRoute = currentRoute,
                            onSelect = navigateTopLevel
                        )
                    }
                }
            }
        }
    }
}
