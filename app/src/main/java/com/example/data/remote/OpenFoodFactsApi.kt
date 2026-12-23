package com.example.data.remote

import com.squareup.moshi.Json
import com.squareup.moshi.JsonClass
import okhttp3.MultipartBody
import okhttp3.OkHttpClient
import okhttp3.RequestBody
import retrofit2.Retrofit
import retrofit2.converter.moshi.MoshiConverterFactory
import retrofit2.http.Field
import retrofit2.http.FormUrlEncoded
import retrofit2.http.GET
import retrofit2.http.Multipart
import retrofit2.http.POST
import retrofit2.http.Part
import retrofit2.http.Path
import retrofit2.http.Query
import com.squareup.moshi.Moshi
import com.squareup.moshi.kotlin.reflect.KotlinJsonAdapterFactory
import java.util.concurrent.TimeUnit

@JsonClass(generateAdapter = true)
data class OffNutrimentsDto(
    @Json(name = "energy-kj_100g") val energyKj100g: Double? = null,
    @Json(name = "energy-kcal_100g") val energyKcal100g: Double? = null,
    @Json(name = "fat_100g") val fat100g: Double? = null,
    @Json(name = "saturated-fat_100g") val saturatedFat100g: Double? = null,
    @Json(name = "carbohydrates_100g") val carbs100g: Double? = null,
    @Json(name = "sugars_100g") val sugars100g: Double? = null,
    @Json(name = "fiber_100g") val fiber100g: Double? = null,
    @Json(name = "proteins_100g") val proteins100g: Double? = null,
    @Json(name = "salt_100g") val salt100g: Double? = null,
    @Json(name = "fruits-vegetables-nuts-estimate-from-ingredients_100g") val fvlEstimate100g: Double? = null,
    @Json(name = "fruits-vegetables-legumes-estimate-from-ingredients_100g") val fvlLegumes100g: Double? = null
)

@JsonClass(generateAdapter = true)
data class OffProductDto(
    val code: String? = null,
    @Json(name = "product_name") val productName: String? = null,
    @Json(name = "product_name_pt") val productNamePt: String? = null,
    @Json(name = "product_name_en") val productNameEn: String? = null,
    val brands: String? = null,
    val quantity: String? = null,
    @Json(name = "image_front_url") val imageFrontUrl: String? = null,
    @Json(name = "image_front_small_url") val imageFrontSmallUrl: String? = null,
    val categories: String? = null,
    @Json(name = "categories_tags") val categoriesTags: List<String>? = null,
    @Json(name = "ingredients_text") val ingredientsText: String? = null,
    @Json(name = "ingredients_text_pt") val ingredientsTextPt: String? = null,
    @Json(name = "ingredients_text_en") val ingredientsTextEn: String? = null,
    @Json(name = "allergens_tags") val allergensTags: List<String>? = null,
    @Json(name = "additives_tags") val additivesTags: List<String>? = null,
    @Json(name = "nutriscore_grade") val nutriscoreGrade: String? = null,
    @Json(name = "nova_group") val novaGroup: Int? = null,
    val nutriments: OffNutrimentsDto? = null
)

@JsonClass(generateAdapter = true)
data class OffProductResponse(
    val status: Int = 0,
    val code: String? = null,
    val product: OffProductDto? = null
)

@JsonClass(generateAdapter = true)
data class OffSearchResponse(
    val count: Int = 0,
    val products: List<OffProductDto> = emptyList()
)

@JsonClass(generateAdapter = true)
data class OffWriteResponse(
    val status: Int? = null,
    @Json(name = "status_verbose") val statusVerbose: String? = null
)

interface OpenFoodFactsApi {

    @GET("api/v2/product/{barcode}.json")
    suspend fun getProductByBarcode(
        @Path("barcode") barcode: String,
        @Query("fields") fields: String = PRODUCT_FIELDS
    ): OffProductResponse

    @GET("cgi/search.pl")
    suspend fun searchProducts(
        @Query("search_terms") query: String,
        @Query("search_simple") searchSimple: Int = 1,
        @Query("action") action: String = "process",
        @Query("json") json: Int = 1,
        @Query("page") page: Int = 1,
        @Query("page_size") pageSize: Int = 15,
        @Query("tagtype_0") tagType0: String? = "countries",
        @Query("tag_contains_0") tagContains0: String? = "contains",
        @Query("tag_0") tag0: String? = "portugal",
        @Query("fields") fields: String = PRODUCT_FIELDS
    ): OffSearchResponse

    @GET("api/v2/search")
    suspend fun searchByCategory(
        @Query("categories_tags_en") categoryTag: String,
        @Query("sort_by") sortBy: String = "nutriscore_score",
        @Query("page_size") pageSize: Int = 20,
        @Query("fields") fields: String = PRODUCT_FIELDS
    ): OffSearchResponse

    @FormUrlEncoded
    @POST("cgi/product_jqm2.pl")
    suspend fun contributeProductMetadata(
        @Field("code") code: String,
        @Field("product_name") productName: String,
        @Field("brands") brands: String,
        @Field("ingredients_text") ingredientsText: String,
        @Field("lang") lang: String,
        @Field("app_name") appName: String = "Lume"
    ): OffWriteResponse

    @Multipart
    @POST("cgi/product_image_upload.pl")
    suspend fun uploadProductImage(
        @Part("code") code: RequestBody,
        @Part("imagefield") imageField: RequestBody,
        @Part imgUpload: MultipartBody.Part
    ): OffWriteResponse

    companion object {
        private const val BASE_URL = "https://world.openfoodfacts.org/"
        const val PRODUCT_FIELDS =
            "code,product_name,product_name_pt,product_name_en,brands,quantity,image_front_url,image_front_small_url,categories,categories_tags,ingredients_text,ingredients_text_pt,ingredients_text_en,allergens_tags,additives_tags,nutriscore_grade,nova_group,nutriments"

        fun create(): OpenFoodFactsApi {
            val client = OkHttpClient.Builder()
                .connectTimeout(15, TimeUnit.SECONDS)
                .readTimeout(20, TimeUnit.SECONDS)
                .addInterceptor { chain ->
                    val request = chain.request().newBuilder()
                        .header("User-Agent", "LumeAndroid/1.0 (https://github.com/pafm77/lume-; machadopafm@gmail.com)")
                        .build()
                    chain.proceed(request)
                }
                .build()

            val moshi = Moshi.Builder()
                .addLast(KotlinJsonAdapterFactory())
                .build()

            return Retrofit.Builder()
                .baseUrl(BASE_URL)
                .client(client)
                .addConverterFactory(MoshiConverterFactory.create(moshi))
                .build()
                .create(OpenFoodFactsApi::class.java)
        }
    }
}
