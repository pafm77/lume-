package com.example.ui.screens

import android.Manifest
import android.content.pm.PackageManager
import android.util.Log
import android.view.ViewGroup
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.CameraSelector
import androidx.camera.core.ExperimentalGetImage
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageCapture
import androidx.camera.core.ImageCaptureException
import androidx.camera.core.ImageProxy
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.DocumentScanner
import androidx.compose.material.icons.rounded.CameraAlt
import androidx.compose.material.icons.rounded.ChevronRight
import androidx.compose.material.icons.rounded.ChildCare
import androidx.compose.material.icons.rounded.PregnantWoman
import androidx.compose.material.icons.rounded.QrCodeScanner
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.ContextCompat
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.example.R
import com.example.domain.model.AppLanguage
import com.example.domain.model.FoodProduct
import com.example.domain.model.UserProfile
import com.example.i18n.lumeStrings
import com.example.ui.components.EducationalDisclaimerBanner
import com.example.ui.components.LocalFloatingNavBottomPadding
import com.example.ui.components.LumeAccentBadge
import com.example.ui.components.LumeHeroCard
import com.example.ui.components.LumePrimaryButton
import com.example.ui.components.LumeWordmarkHeader
import com.example.ui.components.NovaBadge
import com.example.ui.components.NutriScoreScale
import com.example.ui.theme.KidsModeAccent
import com.example.ui.theme.LocalLumeThemeExtras
import com.example.ui.theme.LumeCameraGrayBg
import com.example.ui.theme.LumeCameraGrayBorder
import com.example.ui.theme.LumeCameraGrayOverlay
import com.example.ui.theme.LumeFlameAmber
import com.example.ui.theme.LumePlumTextDark
import com.example.ui.theme.LumeWhite
import com.example.ui.theme.PregnancyModeAccent
import com.google.mlkit.vision.barcode.BarcodeScanning
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean
import kotlinx.coroutines.launch

private enum class ScanMode { BARCODE, OCR }

private data class IllustrativePack(
    val id: String,
    val drawableRes: Int,
    val titlePt: String,
    val titleEn: String,
    val subtitlePt: String,
    val subtitleEn: String,
    val sampleIngredientsPt: String,
    val sampleIngredientsEn: String
)

@Composable
fun ScannerScreen(
    profile: UserProfile,
    history: List<FoodProduct>,
    onScanBarcode: (String) -> Unit,
    onAnalyzeOcr: (String) -> Unit,
    onOpenProduct: (FoodProduct) -> Unit,
    onOpenContribute: (String) -> Unit
) {
    val s = lumeStrings()
    val context = LocalContext.current
    val extras = LocalLumeThemeExtras.current
    val listState = rememberLazyListState()
    val scope = rememberCoroutineScope()

    var scanMode by remember { mutableStateOf(ScanMode.BARCODE) }
    var manualBarcode by remember { mutableStateOf("") }
    var ocrCapturedText by remember { mutableStateOf("") }
    var hasCameraPermission by remember {
        mutableStateOf(
            ContextCompat.checkSelfPermission(context, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED
        )
    }

    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission()
    ) { granted ->
        hasCameraPermission = granted
    }

    val sampleBarcodes = remember(s.language) {
        if (s.language == AppLanguage.EN) {
            listOf(
                "5411188112709" to "Alpro Almond (PT)",
                "5449000054227" to "Coca-Cola (PT)",
                "3046920029759" to "Lindt Dark Chocolate",
                "3033490004743" to "Danone Skyr"
            )
        } else {
            listOf(
                "5411188112709" to "Alpro Amêndoa (PT)",
                "5449000054227" to "Coca-Cola (PT)",
                "3046920029759" to "Lindt Chocolate Negro",
                "3033490004743" to "Danone Skyr"
            )
        }
    }

    val illustrativePacks = remember {
        listOf(
            IllustrativePack(
                id = "milk",
                drawableRes = R.drawable.sample_milk,
                titlePt = "Bebida de Amêndoa",
                titleEn = "Almond Drink",
                subtitlePt = "Exemplo fictício · Lecitina (E322), goma xantana (E415)",
                subtitleEn = "Fictional example · Lecithin (E322), xanthan gum (E415)",
                sampleIngredientsPt = "Água, amêndoa (2,5%), sal marinho, estabilizante: goma xantana (E415), emulsionante: lecitina de girassol (E322). [Exemplo ilustrativo fictício]",
                sampleIngredientsEn = "Water, almond (2.5%), sea salt, stabilizer: xanthan gum (E415), emulsifier: sunflower lecithin (E322). [Fictional illustrative example]"
            ),
            IllustrativePack(
                id = "oats",
                drawableRes = R.drawable.sample_oats,
                titlePt = "Flocos de Aveia",
                titleEn = "Oat Flakes",
                subtitlePt = "Exemplo fictício · 100% integral, sem aditivos",
                subtitleEn = "Fictional example · 100% wholegrain, no additives",
                sampleIngredientsPt = "Flocos de aveia integrais (100%). Pode conter vestígios de glúten. [Exemplo ilustrativo fictício]",
                sampleIngredientsEn = "Wholegrain oat flakes (100%). May contain traces of gluten. [Fictional illustrative example]"
            ),
            IllustrativePack(
                id = "yogurt",
                drawableRes = R.drawable.sample_yogurt,
                titlePt = "Iogurte de Mirtilo",
                titleEn = "Blueberry Yogurt",
                subtitlePt = "Exemplo fictício · Pectina (E440), ácido cítrico (E330)",
                subtitleEn = "Fictional example · Pectin (E440), citric acid (E330)",
                sampleIngredientsPt = "Leite pasteurizado, mirtilo (10%), açúcar, espessante: pectina (E440), regulador de acidez: ácido cítrico (E330), fermentos lácteos. [Exemplo ilustrativo fictício]",
                sampleIngredientsEn = "Pasteurized milk, blueberry (10%), sugar, thickener: pectin (E440), acidity regulator: citric acid (E330), live yogurt cultures. [Fictional illustrative example]"
            )
        )
    }

    LazyColumn(
        state = listState,
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(
            start = 16.dp,
            top = 14.dp,
            end = 16.dp,
            bottom = 16.dp + LocalFloatingNavBottomPadding.current
        ),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                LumeWordmarkHeader(showSlogan = true)
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    if (profile.kidsMode) {
                        Surface(shape = RoundedCornerShape(999.dp), color = KidsModeAccent) {
                            Icon(
                                Icons.Rounded.ChildCare,
                                contentDescription = s.kidsModeTitle,
                                tint = LumeWhite,
                                modifier = Modifier.padding(6.dp).size(18.dp)
                            )
                        }
                    }
                    if (profile.pregnancyMode) {
                        Surface(shape = RoundedCornerShape(999.dp), color = PregnancyModeAccent) {
                            Icon(
                                Icons.Rounded.PregnantWoman,
                                contentDescription = s.pregnancyModeTitle,
                                tint = LumeWhite,
                                modifier = Modifier.padding(6.dp).size(18.dp)
                            )
                        }
                    }
                }
            }
        }

        // Lume v0.4 Hero Banner with tomato can + scanner reticle
        item {
            LumeHeroCard(
                onScanBarcodeClick = {
                    scanMode = ScanMode.BARCODE
                    scope.launch { listState.animateScrollToItem(2) }
                },
                onScanOcrClick = {
                    scanMode = ScanMode.OCR
                    scope.launch { listState.animateScrollToItem(2) }
                }
            )
        }

        // Mode switcher (Barcode vs On-Device OCR)
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                FilterChip(
                    selected = scanMode == ScanMode.BARCODE,
                    onClick = { scanMode = ScanMode.BARCODE },
                    label = { Text(s.modeBarcode) },
                    leadingIcon = { Icon(Icons.Rounded.QrCodeScanner, contentDescription = null, modifier = Modifier.size(18.dp)) },
                    modifier = Modifier.weight(1f).testTag("scan_mode_barcode"),
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = LumeFlameAmber,
                        selectedLabelColor = LumePlumTextDark,
                        selectedLeadingIconColor = LumePlumTextDark
                    )
                )
                FilterChip(
                    selected = scanMode == ScanMode.OCR,
                    onClick = { scanMode = ScanMode.OCR },
                    label = { Text(s.modeOcr) },
                    leadingIcon = { Icon(Icons.Outlined.DocumentScanner, contentDescription = null, modifier = Modifier.size(18.dp)) },
                    modifier = Modifier.weight(1f).testTag("scan_mode_ocr"),
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = LumeFlameAmber,
                        selectedLabelColor = LumePlumTextDark,
                        selectedLeadingIconColor = LumePlumTextDark
                    )
                )
            }
        }

        // Live CameraX viewfinder or neutral gray permission card
        item {
            if (hasCameraPermission) {
                LiveCameraCard(
                    mode = scanMode,
                    onBarcodeDetected = { code -> onScanBarcode(code) },
                    onOcrTextDetected = { text -> ocrCapturedText = text }
                )
            } else {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = LumeCameraGrayBg),
                    border = BorderStroke(1.dp, LumeCameraGrayBorder)
                ) {
                    Column(
                        modifier = Modifier.padding(22.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.CameraAlt,
                            contentDescription = null,
                            tint = LumeFlameAmber,
                            modifier = Modifier.size(44.dp)
                        )
                        Text(
                            text = s.cameraPermissionTitle,
                            style = MaterialTheme.typography.titleLarge,
                            color = LumeWhite
                        )
                        Text(
                            text = s.cameraPermissionBody,
                            style = MaterialTheme.typography.bodyMedium,
                            color = LumeWhite.copy(alpha = 0.82f)
                        )
                        Button(
                            onClick = { permissionLauncher.launch(Manifest.permission.CAMERA) },
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(54.dp)
                                .testTag("grant_camera_button"),
                            shape = RoundedCornerShape(14.dp),
                            colors = ButtonDefaults.buttonColors(
                                containerColor = LumeFlameAmber,
                                contentColor = LumePlumTextDark
                            )
                        ) {
                            Text(
                                text = s.grantPermission,
                                style = MaterialTheme.typography.labelLarge.copy(fontWeight = FontWeight.SemiBold)
                            )
                        }
                    }
                }
            }
        }

        // Illustrative fictional packs from Lume v0.4
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = if (s.language == AppLanguage.EN) "Illustrative examples" else "Exemplos ilustrativos",
                        style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold)
                    )
                    Text(
                        text = if (s.language == AppLanguage.EN) {
                            "Fictional packs for testing label analysis offline."
                        } else {
                            "Embalagens fictícias apenas para testar a leitura de rótulos."
                        },
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(bottom = 4.dp)
                    )

                    illustrativePacks.forEachIndexed { idx, pack ->
                        if (idx > 0) {
                            Box(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(1.dp)
                                    .background(MaterialTheme.colorScheme.outline.copy(alpha = 0.7f))
                            )
                        }
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(14.dp))
                                .clickable {
                                    onAnalyzeOcr(
                                        if (s.language == AppLanguage.EN) pack.sampleIngredientsEn else pack.sampleIngredientsPt
                                    )
                                }
                                .padding(vertical = 10.dp, horizontal = 4.dp)
                                .testTag("illustrative_pack_${pack.id}"),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(60.dp)
                                    .clip(RoundedCornerShape(14.dp))
                                    .background(extras.softSurface),
                                contentAlignment = Alignment.Center
                            ) {
                                Image(
                                    painter = painterResource(id = pack.drawableRes),
                                    contentDescription = if (s.language == AppLanguage.EN) pack.titleEn else pack.titlePt,
                                    contentScale = ContentScale.Fit,
                                    modifier = Modifier.size(52.dp)
                                )
                            }
                            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                                Text(
                                    text = if (s.language == AppLanguage.EN) pack.titleEn else pack.titlePt,
                                    style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold),
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                                Text(
                                    text = if (s.language == AppLanguage.EN) pack.subtitleEn else pack.subtitlePt,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    maxLines = 2,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                            Icon(
                                imageVector = Icons.Rounded.ChevronRight,
                                contentDescription = null,
                                tint = MaterialTheme.colorScheme.onSurfaceVariant,
                                modifier = Modifier.size(18.dp)
                            )
                        }
                    }
                }
            }
        }

        // OCR detected editable box
        if (scanMode == ScanMode.OCR) {
            item {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
                ) {
                    Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text(
                            text = s.ocrDetectedTitle,
                            style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.SemiBold)
                        )
                        OutlinedTextField(
                            value = ocrCapturedText,
                            onValueChange = { ocrCapturedText = it },
                            placeholder = {
                                Text(
                                    if (s.language == AppLanguage.EN) "e.g., Water, sugar, citric acid (E330), aspartame (E951), E102..."
                                    else "ex.: Água, açúcar, ácido cítrico (E330), aspartamo (E951), E102..."
                                )
                            },
                            minLines = 3,
                            modifier = Modifier.fillMaxWidth().testTag("ocr_text_input"),
                            shape = RoundedCornerShape(14.dp)
                        )
                        LumePrimaryButton(
                            text = s.ocrAnalyzeButton,
                            onClick = {
                                if (ocrCapturedText.isNotBlank()) onAnalyzeOcr(ocrCapturedText)
                            },
                            enabled = ocrCapturedText.isNotBlank(),
                            testTag = "ocr_analyze_button",
                            modifier = Modifier.fillMaxWidth()
                        )
                    }
                }
            }
        }

        // Manual barcode lookup
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                OutlinedTextField(
                    value = manualBarcode,
                    onValueChange = { manualBarcode = it.filter { ch -> ch.isDigit() }.take(14) },
                    label = { Text(s.manualBarcodeLabel) },
                    leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null) },
                    singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Search),
                    keyboardActions = KeyboardActions(onSearch = {
                        if (manualBarcode.length >= 7) onScanBarcode(manualBarcode)
                    }),
                    modifier = Modifier.weight(1f).testTag("manual_barcode_input"),
                    shape = RoundedCornerShape(16.dp)
                )
                LumePrimaryButton(
                    text = s.lookupButton,
                    onClick = { onScanBarcode(manualBarcode) },
                    enabled = manualBarcode.length >= 7,
                    testTag = "lookup_barcode_button"
                )
            }
        }

        // Quick real Open Food Facts samples
        item {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(
                    text = s.quickSamplesTitle,
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    sampleBarcodes.forEach { (code, label) ->
                        Surface(
                            modifier = Modifier.clickable { onScanBarcode(code) }.testTag("sample_$code"),
                            shape = RoundedCornerShape(999.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
                        ) {
                            Text(
                                text = label,
                                modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp),
                                style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Medium)
                            )
                        }
                    }
                }
            }
        }

        // Local history
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = s.recentScansTitle,
                    style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold)
                )
                Surface(
                    modifier = Modifier.clickable { onOpenContribute(manualBarcode) }.testTag("scanner_contribute_link"),
                    shape = RoundedCornerShape(999.dp),
                    color = MaterialTheme.colorScheme.surfaceContainer
                ) {
                    Text(
                        text = "+ Open Food Facts",
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                        style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.SemiBold)
                    )
                }
            }
        }

        if (history.isEmpty()) {
            item {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer)
                ) {
                    Text(
                        text = s.noHistoryYet,
                        modifier = Modifier.padding(18.dp),
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        } else {
            items(history.take(10), key = { it.barcode }) { product ->
                ProductSummaryRow(product = product, onClick = { onOpenProduct(product) })
            }
        }

        item {
            Spacer(Modifier.height(4.dp))
            EducationalDisclaimerBanner()
        }
    }
}

@androidx.annotation.OptIn(ExperimentalGetImage::class)
@Composable
private fun LiveCameraCard(
    mode: ScanMode,
    onBarcodeDetected: (String) -> Unit,
    onOcrTextDetected: (String) -> Unit
) {
    val s = lumeStrings()
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    val currentMode by androidx.compose.runtime.rememberUpdatedState(mode)
    val currentOnBarcode by androidx.compose.runtime.rememberUpdatedState(onBarcodeDetected)
    val executor = remember { Executors.newSingleThreadExecutor() }
    val barcodeScanner = remember {
        val options = com.google.mlkit.vision.barcode.BarcodeScannerOptions.Builder()
            .setBarcodeFormats(
                com.google.mlkit.vision.barcode.common.Barcode.FORMAT_EAN_13,
                com.google.mlkit.vision.barcode.common.Barcode.FORMAT_EAN_8,
                com.google.mlkit.vision.barcode.common.Barcode.FORMAT_UPC_A,
                com.google.mlkit.vision.barcode.common.Barcode.FORMAT_UPC_E
            )
            .build()
        BarcodeScanning.getClient(options)
    }
    val textRecognizer = remember { TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS) }
    val imageCapture = remember { ImageCapture.Builder().setCaptureMode(ImageCapture.CAPTURE_MODE_MINIMIZE_LATENCY).build() }
    val lastDetectedAtMs = remember { java.util.concurrent.atomic.AtomicLong(0L) }
    var cameraError by remember { mutableStateOf<String?>(null) }

    DisposableEffect(Unit) {
        onDispose {
            executor.shutdown()
            barcodeScanner.close()
            textRecognizer.close()
        }
    }

    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(containerColor = LumeCameraGrayBg),
        border = BorderStroke(1.dp, LumeCameraGrayBorder)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(230.dp)
                .clip(RoundedCornerShape(24.dp))
        ) {
            AndroidView(
                modifier = Modifier.fillMaxSize(),
                factory = { ctx ->
                    val previewView = PreviewView(ctx).apply {
                        layoutParams = ViewGroup.LayoutParams(
                            ViewGroup.LayoutParams.MATCH_PARENT,
                            ViewGroup.LayoutParams.MATCH_PARENT
                        )
                    }
                    val providerFuture = ProcessCameraProvider.getInstance(ctx)
                    providerFuture.addListener({
                        runCatching {
                            val cameraProvider = providerFuture.get()
                            val preview = Preview.Builder().build().also {
                                it.setSurfaceProvider(previewView.surfaceProvider)
                            }
                            val analysis = ImageAnalysis.Builder()
                                .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                                .build()
                                .also { imgAnalysis ->
                                    imgAnalysis.setAnalyzer(executor) { imageProxy: ImageProxy ->
                                        val mediaImage = imageProxy.image
                                        val now = System.currentTimeMillis()
                                        if (currentMode == ScanMode.BARCODE && mediaImage != null && (now - lastDetectedAtMs.get() >= 3000L)) {
                                            val img = InputImage.fromMediaImage(mediaImage, imageProxy.imageInfo.rotationDegrees)
                                            barcodeScanner.process(img)
                                                .addOnSuccessListener { barcodes ->
                                                    val value = barcodes.firstOrNull { !it.rawValue.isNullOrBlank() }?.rawValue
                                                    val detectTime = System.currentTimeMillis()
                                                    val prev = lastDetectedAtMs.get()
                                                    if (value != null && detectTime - prev >= 3000L && lastDetectedAtMs.compareAndSet(prev, detectTime)) {
                                                        currentOnBarcode(value)
                                                    }
                                                }
                                                .addOnCompleteListener { imageProxy.close() }
                                        } else {
                                            imageProxy.close()
                                        }
                                    }
                                }
                            cameraProvider.unbindAll()
                            cameraProvider.bindToLifecycle(
                                lifecycleOwner,
                                CameraSelector.DEFAULT_BACK_CAMERA,
                                preview,
                                imageCapture,
                                analysis
                            )
                            cameraError = null
                        }.onFailure { err ->
                            Log.e("LumeCamera", "Failed to bind camera", err)
                            cameraError = err.localizedMessage ?: "Camera unavailable"
                        }
                    }, ContextCompat.getMainExecutor(ctx))
                    previewView
                }
            )

            // Corner reticle hint overlay
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .align(Alignment.BottomCenter)
                    .background(LumeCameraGrayOverlay.copy(alpha = 0.82f))
                    .padding(horizontal = 14.dp, vertical = 10.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = cameraError?.let {
                            if (s.language == AppLanguage.EN) "Camera unavailable ($it). Use manual barcode input below."
                            else "Câmara indisponível ($it). Usa a introdução manual abaixo."
                        } ?: if (mode == ScanMode.BARCODE) s.barcodeHint else s.ocrHint,
                        style = MaterialTheme.typography.bodySmall,
                        color = LumeWhite,
                        modifier = Modifier.weight(1f)
                    )
                    if (mode == ScanMode.OCR) {
                        Spacer(Modifier.width(10.dp))
                        Surface(
                            modifier = Modifier
                                .clickable {
                                    imageCapture.takePicture(
                                        ContextCompat.getMainExecutor(context),
                                        object : ImageCapture.OnImageCapturedCallback() {
                                            override fun onCaptureSuccess(image: ImageProxy) {
                                                val mediaImg = image.image
                                                if (mediaImg != null) {
                                                    val input = InputImage.fromMediaImage(mediaImg, image.imageInfo.rotationDegrees)
                                                    textRecognizer.process(input)
                                                        .addOnSuccessListener { result ->
                                                            onOcrTextDetected(result.text)
                                                        }
                                                        .addOnCompleteListener { image.close() }
                                                } else {
                                                    image.close()
                                                }
                                            }
                                            override fun onError(exception: ImageCaptureException) {
                                                Log.e("LumeCamera", "OCR capture failed", exception)
                                            }
                                        }
                                    )
                                }
                                .testTag("capture_ocr_button"),
                            shape = RoundedCornerShape(999.dp),
                            color = LumeFlameAmber
                        ) {
                            Text(
                                text = s.captureOcr,
                                modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp),
                                style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                                color = LumePlumTextDark
                            )
                        }
                    } else {
                        LumeAccentBadge(text = "ML Kit")
                    }
                }
            }
        }
    }
}

@Composable
fun ProductSummaryRow(
    product: FoodProduct,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .testTag("product_row_${product.barcode}"),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(
                        text = product.name,
                        style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.SemiBold),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    if (product.isFavorite) {
                        Icon(
                            imageVector = Icons.Rounded.Star,
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.onSurface,
                            modifier = Modifier.size(16.dp)
                        )
                    }
                }
                Text(
                    text = product.brand,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                    NutriScoreScale(grade = product.nutriScore.grade, compact = true)
                    NovaBadge(group = product.nova.group, compact = true)
                }
            }
        }
    }
}
