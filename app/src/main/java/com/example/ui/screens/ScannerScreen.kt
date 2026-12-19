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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.DocumentScanner
import androidx.compose.material.icons.rounded.CameraAlt
import androidx.compose.material.icons.rounded.ChildCare
import androidx.compose.material.icons.rounded.PregnantWoman
import androidx.compose.material.icons.rounded.QrCodeScanner
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Star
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
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.ContextCompat
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.example.domain.model.AppLanguage
import com.example.domain.model.FoodProduct
import com.example.domain.model.UserProfile
import com.example.i18n.lumeStrings
import com.example.ui.components.EducationalDisclaimerBanner
import com.example.ui.components.LocalFloatingNavBottomPadding
import com.example.ui.components.LumeAccentBadge
import com.example.ui.components.LumeFlameDivider
import com.example.ui.components.LumePrimaryButton
import com.example.ui.components.LumeWordmarkHeader
import com.example.ui.components.NovaBadge
import com.example.ui.components.NutriScoreScale
import com.example.ui.theme.KidsModeAccent
import com.example.ui.theme.LumeFlameAmber
import com.example.ui.theme.LumePlum
import com.example.ui.theme.LumePlumTextDark
import com.example.ui.theme.LumeWhite
import com.example.ui.theme.PregnancyModeAccent
import com.google.mlkit.vision.barcode.BarcodeScanning
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean

private enum class ScanMode { BARCODE, OCR }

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
                "3017620422003" to "Nutella",
                "5449000000996" to "Coca-Cola",
                "5601012011125" to "Luso Water",
                "3033490004743" to "Danone Natural"
            )
        } else {
            listOf(
                "3017620422003" to "Nutella",
                "5449000000996" to "Coca-Cola",
                "5601012011125" to "Água Luso",
                "3033490004743" to "Danone Natural"
            )
        }
    }

    LazyColumn(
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
            LumeFlameDivider(modifier = Modifier.padding(top = 10.dp))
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

        // Live CameraX viewfinder or permission card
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
                    colors = CardDefaults.cardColors(containerColor = LumePlum)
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
                            color = LumeWhite.copy(alpha = 0.8f)
                        )
                        LumePrimaryButton(
                            text = s.grantPermission,
                            onClick = { permissionLauncher.launch(Manifest.permission.CAMERA) },
                            testTag = "grant_camera_button",
                            modifier = Modifier.fillMaxWidth()
                        )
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
    val executor = remember { Executors.newSingleThreadExecutor() }
    val barcodeScanner = remember { BarcodeScanning.getClient() }
    val textRecognizer = remember { TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS) }
    val imageCapture = remember { ImageCapture.Builder().setCaptureMode(ImageCapture.CAPTURE_MODE_MINIMIZE_LATENCY).build() }
    val scanLock = remember { AtomicBoolean(false) }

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
        colors = CardDefaults.cardColors(containerColor = LumePlum)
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
                                        if (mode == ScanMode.BARCODE && mediaImage != null && !scanLock.get()) {
                                            val img = InputImage.fromMediaImage(mediaImage, imageProxy.imageInfo.rotationDegrees)
                                            barcodeScanner.process(img)
                                                .addOnSuccessListener { barcodes ->
                                                    val value = barcodes.firstOrNull { !it.rawValue.isNullOrBlank() }?.rawValue
                                                    if (value != null && scanLock.compareAndSet(false, true)) {
                                                        onBarcodeDetected(value)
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
                        }.onFailure { Log.e("LumeCamera", "Failed to bind camera", it) }
                    }, ContextCompat.getMainExecutor(ctx))
                    previewView
                }
            )

            // Corner reticle hint overlay
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .align(Alignment.BottomCenter)
                    .background(LumePlum.copy(alpha = 0.78f))
                    .padding(horizontal = 14.dp, vertical = 10.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = if (mode == ScanMode.BARCODE) s.barcodeHint else s.ocrHint,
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
