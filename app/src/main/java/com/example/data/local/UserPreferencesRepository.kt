package com.example.data.local

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.floatPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.example.domain.model.AppLanguage
import com.example.domain.model.ThemeMode
import com.example.domain.model.UserProfile
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.lumeDataStore: DataStore<Preferences> by preferencesDataStore(name = "lume_user_profile")

class UserPreferencesRepository(private val context: Context) {

    private object Keys {
        val ALLERGIES = stringSetPreferencesKey("allergies")
        val INTOLERANCES = stringSetPreferencesKey("intolerances")
        val DIETS = stringSetPreferencesKey("diets")
        val KIDS_MODE = booleanPreferencesKey("kids_mode")
        val PREGNANCY_MODE = booleanPreferencesKey("pregnancy_mode")
        val LANGUAGE = stringPreferencesKey("language")
        val THEME_MODE = stringPreferencesKey("theme_mode")
        val FONT_SCALE = floatPreferencesKey("font_scale")
        val ONBOARDING_COMPLETED = booleanPreferencesKey("onboarding_completed")
    }

    val profileFlow: Flow<UserProfile> = context.lumeDataStore.data.map { prefs ->
        UserProfile(
            allergies = prefs[Keys.ALLERGIES] ?: emptySet(),
            intolerances = prefs[Keys.INTOLERANCES] ?: emptySet(),
            diets = prefs[Keys.DIETS] ?: emptySet(),
            kidsMode = prefs[Keys.KIDS_MODE] ?: false,
            pregnancyMode = prefs[Keys.PREGNANCY_MODE] ?: false,
            language = runCatching { AppLanguage.valueOf(prefs[Keys.LANGUAGE] ?: "PT") }.getOrDefault(AppLanguage.PT),
            themeMode = runCatching { ThemeMode.valueOf(prefs[Keys.THEME_MODE] ?: "SYSTEM") }.getOrDefault(ThemeMode.SYSTEM),
            fontScale = prefs[Keys.FONT_SCALE] ?: 1.0f,
            onboardingCompleted = prefs[Keys.ONBOARDING_COMPLETED] ?: false
        )
    }

    suspend fun toggleAllergy(id: String) {
        context.lumeDataStore.edit { prefs ->
            val current = prefs[Keys.ALLERGIES] ?: emptySet()
            prefs[Keys.ALLERGIES] = if (id in current) current - id else current + id
        }
    }

    suspend fun toggleIntolerance(id: String) {
        context.lumeDataStore.edit { prefs ->
            val current = prefs[Keys.INTOLERANCES] ?: emptySet()
            prefs[Keys.INTOLERANCES] = if (id in current) current - id else current + id
        }
    }

    suspend fun toggleDiet(id: String) {
        context.lumeDataStore.edit { prefs ->
            val current = prefs[Keys.DIETS] ?: emptySet()
            prefs[Keys.DIETS] = if (id in current) current - id else current + id
        }
    }

    suspend fun setKidsMode(enabled: Boolean) {
        context.lumeDataStore.edit { it[Keys.KIDS_MODE] = enabled }
    }

    suspend fun setPregnancyMode(enabled: Boolean) {
        context.lumeDataStore.edit { it[Keys.PREGNANCY_MODE] = enabled }
    }

    suspend fun setLanguage(language: AppLanguage) {
        context.lumeDataStore.edit { it[Keys.LANGUAGE] = language.name }
    }

    suspend fun setThemeMode(mode: ThemeMode) {
        context.lumeDataStore.edit { it[Keys.THEME_MODE] = mode.name }
    }

    suspend fun setFontScale(scale: Float) {
        context.lumeDataStore.edit { it[Keys.FONT_SCALE] = scale.coerceIn(0.85f, 1.35f) }
    }

    suspend fun setOnboardingCompleted(done: Boolean) {
        context.lumeDataStore.edit { it[Keys.ONBOARDING_COMPLETED] = done }
    }

    suspend fun clearAll() {
        context.lumeDataStore.edit { prefs ->
            prefs.clear()
            prefs[Keys.ONBOARDING_COMPLETED] = true
        }
    }
}
