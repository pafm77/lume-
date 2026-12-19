package com.example.data.local

import android.content.Context
import com.example.domain.model.Additive
import com.example.domain.model.AdditivesDatabase
import com.squareup.moshi.Moshi
import com.squareup.moshi.kotlin.reflect.KotlinJsonAdapterFactory

class AdditiveAssetsDataSource(
    private val context: Context,
    private val moshi: Moshi = Moshi.Builder().addLast(KotlinJsonAdapterFactory()).build()
) {
    private var cached: List<Additive>? = null

    fun loadAll(): List<Additive> {
        cached?.let { return it }
        val json = context.assets.open("additives.json").bufferedReader().use { it.readText() }
        val adapter = moshi.adapter(AdditivesDatabase::class.java)
        val parsed = adapter.fromJson(json)?.additives.orEmpty()
        cached = parsed
        return parsed
    }

    fun findByCode(code: String): Additive? {
        val clean = code.trim().uppercase()
        return loadAll().firstOrNull { it.code.equals(clean, ignoreCase = true) }
    }
}
