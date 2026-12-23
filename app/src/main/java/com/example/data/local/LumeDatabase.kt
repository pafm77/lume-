package com.example.data.local

import android.content.Context
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import kotlinx.coroutines.flow.Flow

@Entity(tableName = "product_history")
data class ProductHistoryEntity(
    @PrimaryKey val barcode: String,
    val name: String,
    val brand: String,
    val imageUrl: String?,
    val categoryTag: String?,
    val categoryName: String?,
    val quantity: String?,
    val ingredientsText: String,
    val allergensCsv: String,
    val additivesCsv: String,
    val isBeverage: Boolean,
    val isWater: Boolean,
    val nutriScoreGrade: String,
    val nutriScoreSource: String,
    val novaGroup: Int?,
    val novaSource: String,
    val novaTriggersCsv: String,
    val energyKj: Double?,
    val energyKcal: Double?,
    val fatG: Double?,
    val saturatedFatG: Double?,
    val carbsG: Double?,
    val sugarsG: Double?,
    val fiberG: Double?,
    val proteinG: Double?,
    val saltG: Double?,
    val fruitsVegPct: Double?,
    val hasSweeteners: Boolean,
    val isFavorite: Boolean,
    val isFromOcr: Boolean,
    val scannedAt: Long
)

@Dao
interface ProductHistoryDao {
    @Query("SELECT * FROM product_history ORDER BY scannedAt DESC")
    fun observeAll(): Flow<List<ProductHistoryEntity>>

    @Query("SELECT * FROM product_history WHERE isFavorite = 1 ORDER BY scannedAt DESC")
    fun observeFavorites(): Flow<List<ProductHistoryEntity>>

    @Query("SELECT * FROM product_history WHERE barcode = :barcode LIMIT 1")
    suspend fun getByBarcode(barcode: String): ProductHistoryEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsert(entity: ProductHistoryEntity)

    @Query("UPDATE product_history SET isFavorite = :favorite WHERE barcode = :barcode")
    suspend fun setFavorite(barcode: String, favorite: Boolean)

    @Query("DELETE FROM product_history WHERE barcode = :barcode")
    suspend fun deleteByBarcode(barcode: String)

    @Query("DELETE FROM product_history")
    suspend fun clearAll()
}

@Database(entities = [ProductHistoryEntity::class], version = 1, exportSchema = false)
abstract class LumeDatabase : RoomDatabase() {
    abstract fun productHistoryDao(): ProductHistoryDao

    companion object {
        @Volatile
        private var INSTANCE: LumeDatabase? = null

        fun getInstance(context: Context): LumeDatabase =
            INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    LumeDatabase::class.java,
                    "lume_local.db"
                ).build().also { INSTANCE = it }
            }
    }
}
