package com.example.ui

import android.net.Uri
import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.example.data.local.UserPreferencesRepository
import com.example.data.repository.LookupOutcome
import com.example.data.repository.ProductRepository
import com.example.domain.model.Additive
import com.example.domain.model.AppLanguage
import com.example.domain.model.FoodProduct
import com.example.domain.model.ThemeMode
import com.example.domain.model.UserProfile
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

sealed class ProductLoadState {
    data object Idle : ProductLoadState()
    data object Loading : ProductLoadState()
    data class Loaded(val product: FoodProduct) : ProductLoadState()
    data class NotFound(val barcode: String) : ProductLoadState()
    data class Error(val messagePt: String, val messageEn: String) : ProductLoadState()
}

sealed class AlternativesState {
    data object Idle : AlternativesState()
    data object Loading : AlternativesState()
    data class Loaded(val items: List<FoodProduct>) : AlternativesState()
    data class Error(val message: String) : AlternativesState()
}

sealed class ContributionState {
    data object Idle : ContributionState()
    data object Submitting : ContributionState()
    data object Success : ContributionState()
    data class Error(val message: String) : ContributionState()
}

sealed class ProductSearchState {
    data object Idle : ProductSearchState()
    data object Loading : ProductSearchState()
    data class Loaded(val items: List<FoodProduct>) : ProductSearchState()
    data class Error(val message: String) : ProductSearchState()
}

class LumeViewModel(
    private val productRepository: ProductRepository,
    private val preferencesRepository: UserPreferencesRepository
) : ViewModel() {

    val profile: StateFlow<UserProfile> = preferencesRepository.profileFlow
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), UserProfile())

    @OptIn(kotlinx.coroutines.ExperimentalCoroutinesApi::class)
    val history: StateFlow<List<FoodProduct>> = profile
        .flatMapLatest { p -> productRepository.observeHistory(p) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val favorites: StateFlow<List<FoodProduct>> = combine(history, profile) { items, _ ->
        items.filter { it.isFavorite }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val additives: List<Additive> = productRepository.allAdditives

    private val _productState = MutableStateFlow<ProductLoadState>(ProductLoadState.Idle)
    val productState: StateFlow<ProductLoadState> = _productState.asStateFlow()

    private val _alternativesState = MutableStateFlow<AlternativesState>(AlternativesState.Idle)
    val alternativesState: StateFlow<AlternativesState> = _alternativesState.asStateFlow()

    private val _productSearchState = MutableStateFlow<ProductSearchState>(ProductSearchState.Idle)
    val productSearchState: StateFlow<ProductSearchState> = _productSearchState.asStateFlow()

    private val _contributionState = MutableStateFlow<ContributionState>(ContributionState.Idle)
    val contributionState: StateFlow<ContributionState> = _contributionState.asStateFlow()

    private val _compareBarcodeA = MutableStateFlow<String?>(null)
    val compareBarcodeA: StateFlow<String?> = _compareBarcodeA.asStateFlow()

    private val _compareBarcodeB = MutableStateFlow<String?>(null)
    val compareBarcodeB: StateFlow<String?> = _compareBarcodeB.asStateFlow()

    private val _snackbarMessage = MutableStateFlow<String?>(null)
    val snackbarMessage: StateFlow<String?> = _snackbarMessage.asStateFlow()

    fun clearSnackbar() {
        _snackbarMessage.value = null
    }

    fun findAdditive(code: String): Additive? = productRepository.findAdditive(code)

    fun scanBarcode(barcode: String, onNavigateToResult: () -> Unit) {
        viewModelScope.launch {
            _productState.value = ProductLoadState.Loading
            _alternativesState.value = AlternativesState.Idle
            onNavigateToResult()
            when (val outcome = productRepository.lookupBarcode(barcode, profile.value)) {
                is LookupOutcome.Success -> _productState.value = ProductLoadState.Loaded(outcome.product)
                is LookupOutcome.NotFound -> _productState.value = ProductLoadState.NotFound(outcome.barcode)
                is LookupOutcome.Error -> _productState.value = ProductLoadState.Error(outcome.messagePt, outcome.messageEn)
            }
        }
    }

    fun openProduct(product: FoodProduct, onNavigateToResult: () -> Unit) {
        viewModelScope.launch {
            val saved = productRepository.cacheAndReturn(product)
            _alternativesState.value = AlternativesState.Idle
            _productState.value = ProductLoadState.Loaded(saved)
            onNavigateToResult()
        }
    }

    fun analyzeOcrIngredients(rawText: String, onNavigateToResult: () -> Unit) {
        viewModelScope.launch {
            _productState.value = ProductLoadState.Loading
            _alternativesState.value = AlternativesState.Idle
            onNavigateToResult()
            val product = productRepository.analyzeOcrText(rawText, profile.value)
            _productState.value = ProductLoadState.Loaded(product)
        }
    }

    fun loadAlternatives(product: FoodProduct) {
        viewModelScope.launch {
            _alternativesState.value = AlternativesState.Loading
            val result = productRepository.fetchHealthierAlternatives(product, profile.value)
            _alternativesState.value = result.fold(
                onSuccess = { AlternativesState.Loaded(it) },
                onFailure = { AlternativesState.Error(it.localizedMessage ?: "Error") }
            )
        }
    }

    fun searchProductsOnline(query: String) {
        if (query.trim().length < 2) return
        viewModelScope.launch {
            _productSearchState.value = ProductSearchState.Loading
            val res = productRepository.searchProductsOnline(query, profile.value)
            _productSearchState.value = res.fold(
                onSuccess = { ProductSearchState.Loaded(it) },
                onFailure = { ProductSearchState.Error(it.localizedMessage ?: "Network error") }
            )
        }
    }

    fun toggleFavorite(product: FoodProduct) {
        viewModelScope.launch {
            val newFav = !product.isFavorite
            productRepository.toggleFavorite(product.barcode, product.isFavorite)
            val current = _productState.value
            if (current is ProductLoadState.Loaded && current.product.barcode == product.barcode) {
                _productState.value = ProductLoadState.Loaded(current.product.copy(isFavorite = newFav))
            }
            _snackbarMessage.value = if (profile.value.language == AppLanguage.EN) {
                if (newFav) "Saved to local favorites" else "Removed from favorites"
            } else {
                if (newFav) "Guardado nos favoritos locais" else "Removido dos favoritos"
            }
        }
    }

    fun stageForComparison(product: FoodProduct) {
        if (_compareBarcodeA.value == null || _compareBarcodeA.value == product.barcode) {
            _compareBarcodeA.value = product.barcode
        } else {
            _compareBarcodeB.value = product.barcode
        }
    }

    fun setCompareSlotA(barcode: String?) {
        _compareBarcodeA.value = barcode
    }

    fun setCompareSlotB(barcode: String?) {
        _compareBarcodeB.value = barcode
    }

    fun swapCompareSlots() {
        val a = _compareBarcodeA.value
        _compareBarcodeA.value = _compareBarcodeB.value
        _compareBarcodeB.value = a
    }

    fun submitContribution(
        barcode: String,
        name: String,
        brand: String,
        ingredients: String,
        frontUri: Uri?,
        ingredientsUri: Uri?,
        nutritionUri: Uri?
    ) {
        viewModelScope.launch {
            _contributionState.value = ContributionState.Submitting
            val result = productRepository.contributeToOpenFoodFacts(
                barcode = barcode,
                name = name,
                brand = brand,
                ingredients = ingredients,
                lang = profile.value.language,
                frontUri = frontUri,
                ingredientsUri = ingredientsUri,
                nutritionUri = nutritionUri
            )
            _contributionState.value = result.fold(
                onSuccess = { ContributionState.Success },
                onFailure = { ContributionState.Error(it.localizedMessage ?: "Submission failed") }
            )
        }
    }

    fun resetContributionState() {
        _contributionState.value = ContributionState.Idle
    }

    // Profile preferences (local-only GDPR)
    fun toggleAllergy(id: String) = viewModelScope.launch { preferencesRepository.toggleAllergy(id) }
    fun toggleIntolerance(id: String) = viewModelScope.launch { preferencesRepository.toggleIntolerance(id) }
    fun toggleDiet(id: String) = viewModelScope.launch { preferencesRepository.toggleDiet(id) }
    fun setKidsMode(enabled: Boolean) = viewModelScope.launch { preferencesRepository.setKidsMode(enabled) }
    fun setPregnancyMode(enabled: Boolean) = viewModelScope.launch { preferencesRepository.setPregnancyMode(enabled) }
    fun setLanguage(lang: AppLanguage) = viewModelScope.launch { preferencesRepository.setLanguage(lang) }
    fun setThemeMode(mode: ThemeMode) = viewModelScope.launch { preferencesRepository.setThemeMode(mode) }
    fun setFontScale(scale: Float) = viewModelScope.launch { preferencesRepository.setFontScale(scale) }
    fun completeOnboarding() = viewModelScope.launch { preferencesRepository.setOnboardingCompleted(true) }

    fun deleteHistoryItem(barcode: String) {
        viewModelScope.launch {
            productRepository.deleteHistoryItem(barcode)
        }
    }

    fun clearAllLocalData() {
        viewModelScope.launch {
            productRepository.clearHistory()
            preferencesRepository.clearAll()
            _compareBarcodeA.value = null
            _compareBarcodeB.value = null
            _productState.value = ProductLoadState.Idle
            _snackbarMessage.value = if (profile.value.language == AppLanguage.EN) {
                "All local data has been cleared."
            } else {
                "Todos os dados locais foram apagados."
            }
        }
    }

    companion object {
        fun factory(
            productRepository: ProductRepository,
            preferencesRepository: UserPreferencesRepository
        ): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T {
                return LumeViewModel(productRepository, preferencesRepository) as T
            }
        }
    }
}
