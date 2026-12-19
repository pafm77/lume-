package com.example

import android.app.Application
import com.example.data.local.AdditiveAssetsDataSource
import com.example.data.local.LumeDatabase
import com.example.data.local.UserPreferencesRepository
import com.example.data.remote.OpenFoodFactsApi
import com.example.data.repository.ProductRepository

class AppContainer(app: Application) {
    val database: LumeDatabase by lazy { LumeDatabase.getInstance(app) }
    val preferencesRepository: UserPreferencesRepository by lazy { UserPreferencesRepository(app) }
    val additivesDataSource: AdditiveAssetsDataSource by lazy { AdditiveAssetsDataSource(app) }
    val openFoodFactsApi: OpenFoodFactsApi by lazy { OpenFoodFactsApi.create() }
    val productRepository: ProductRepository by lazy {
        ProductRepository(
            context = app,
            api = openFoodFactsApi,
            dao = database.productHistoryDao(),
            additivesSource = additivesDataSource
        )
    }
}

class LumeApplication : Application() {
    lateinit var container: AppContainer
        private set

    override fun onCreate() {
        super.onCreate()
        container = AppContainer(this)
    }
}
