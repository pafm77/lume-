package com.example.domain.model

data class UserProfile(
    val allergies: Set<String> = emptySet(),
    val intolerances: Set<String> = emptySet(),
    val diets: Set<String> = emptySet(),
    val kidsMode: Boolean = false,
    val pregnancyMode: Boolean = false,
    val language: AppLanguage = AppLanguage.PT,
    val themeMode: ThemeMode = ThemeMode.SYSTEM,
    val fontScale: Float = 1.0f,
    val onboardingCompleted: Boolean = false
)

object ProfileOptions {
    data class Option(
        val id: String,
        val labelPt: String,
        val labelEn: String,
        val keywords: List<String>
    ) {
        fun label(lang: AppLanguage) = if (lang == AppLanguage.EN) labelEn else labelPt
    }

    val allergies = listOf(
        Option("gluten", "Glúten", "Gluten", listOf("gluten", "trigo", "wheat", "cevada", "barley", "centeio", "rye", "aveia", "espelt")),
        Option("milk", "Leite", "Milk", listOf("milk", "leite", "nata", "cream", "soro", "whey", "caseína", "casein", "manteiga", "butter", "queijo", "cheese")),
        Option("eggs", "Ovos", "Eggs", listOf("egg", "ovo", "albumina", "albumin")),
        Option("soy", "Soja", "Soy", listOf("soy", "soja", "e322", "lecitina de soja")),
        Option("peanuts", "Amendoim", "Peanuts", listOf("peanut", "amendoim")),
        Option("nuts", "Frutos de casca rija", "Tree nuts", listOf("nut", "noz", "amêndoa", "almond", "avelã", "hazelnut", "caju", "cashew", "pistachio", "pistácio")),
        Option("sulphites", "Sulfitos", "Sulphites", listOf("sulphite", "sulfito", "dióxido de enxofre", "e220", "e221", "e222", "e223", "e224")),
        Option("fish", "Peixe", "Fish", listOf("fish", "peixe", "bacalhau", "atum", "salmão")),
        Option("crustaceans", "Marisco", "Shellfish", listOf("crustacean", "marisco", "camarão", "shrimp", "molusc", "mollusc")),
        Option("sesame", "Sésamo", "Sesame", listOf("sesame", "sésamo")),
        Option("mustard", "Mostarda", "Mustard", listOf("mustard", "mostarda")),
        Option("celery", "Aipo", "Celery", listOf("celery", "aipo"))
    )

    val intolerances = listOf(
        Option("lactose", "Lactose", "Lactose", listOf("lactose", "leite", "milk", "soro de leite", "whey")),
        Option("fructose", "Frutose", "Fructose", listOf("frutose", "fructose", "xarope de glicose-frutose", "hfcs", "mel", "honey")),
        Option("histamine", "Histamina", "Histamine", listOf("vinho", "fermentado", "sulfito", "e220", "e211", "benzoato", "queijo curado"))
    )

    val diets = listOf(
        Option("vegan", "Vegan", "Vegan", listOf("leite", "milk", "ovo", "egg", "carne", "meat", "peixe", "fish", "mel", "honey", "gelatina", "gelatin", "e120", "e901", "e904", "soro", "whey")),
        Option("vegetarian", "Vegetariano", "Vegetarian", listOf("carne", "meat", "peixe", "fish", "gelatina", "gelatin", "e120", "frango", "porco", "bovino", "atum")),
        Option("gluten_free", "Sem glúten", "Gluten-free", listOf("gluten", "trigo", "wheat", "cevada", "barley", "centeio", "rye", "malte", "malt")),
        Option("lactose_free", "Sem lactose", "Lactose-free", listOf("lactose", "leite", "milk", "nata", "cream", "soro", "whey"))
    )
}
