import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  FileScan,
  Loader2,
  ShieldCheck,
  Upload
} from 'lucide-react';
import { STRINGS } from '../i18n/translations';
import { buildOcrProduct, runLocalOcr } from '../services/ocr';
import type { AppLanguage, FoodProduct } from '../types/lume';

interface OcrPageProps {
  lang: AppLanguage;
  onAnalyzeResult: (product: FoodProduct) => void;
}

export function OcrPage({ lang, onAnalyzeResult }: OcrPageProps) {
  const t = STRINGS[lang];
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const [text, setText] = useState('');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [lowConfidence, setLowConfidence] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageFile = async (file: File | null | undefined) => {
    if (!file) return;
    setProcessing(true);
    setProgress(0);
    setError(null);
    try {
      const res = await runLocalOcr(file, lang, setProgress);
      setText(res.text);
      setConfidence(res.confidence);
      setLowConfidence(res.isLowConfidence);
    } catch {
      setError(
        lang === 'en'
          ? 'Could not process this image locally. You can retry with a sharper photo or type the ingredients manually below.'
          : 'Não foi possível processar esta imagem localmente. Tenta novamente com melhor iluminação ou escreve os ingredientes manualmente abaixo.'
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="stack">
      <div>
        <h1>{t.ocrTitle}</h1>
        <p className="muted">{t.ocrSub}</p>
      </div>

      <section className="card stack">
        <div className="row" style={{ gap: 8, color: 'var(--beneficial)', fontSize: '0.86rem', fontWeight: 600 }}>
          <ShieldCheck size={18} aria-hidden="true" />
          <span>
            {lang === 'en'
              ? '100% local processing (Tesseract.js) — photos stay on your device.'
              : 'Processamento 100% local (Tesseract.js) — as fotografias nunca saem do teu dispositivo.'}
          </span>
        </div>

        {/* Hidden file inputs for native mobile camera capture & gallery upload */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={(e) => {
            void handleImageFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        <input
          ref={uploadInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            void handleImageFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />

        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-gold"
            disabled={processing}
            onClick={() => cameraInputRef.current?.click()}
            data-testid="ocr-camera-btn"
          >
            <Camera size={18} aria-hidden="true" />
            {t.ocrTakePhoto}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            disabled={processing}
            onClick={() => uploadInputRef.current?.click()}
            data-testid="ocr-upload-btn"
          >
            <Upload size={18} aria-hidden="true" />
            {t.ocrUploadPhoto}
          </button>
        </div>

        {processing && (
          <div className="card-soft" role="status" style={{ marginBottom: 0 }}>
            <div className="row">
              <Loader2 size={18} aria-hidden="true" />
              <strong>{t.ocrProcessing} ({progress}%)</strong>
            </div>
          </div>
        )}

        {error && (
          <div className="alert-card ALLERGEN" role="alert">
            <AlertTriangle size={18} aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {lowConfidence && (
          <div className="notice" role="status">
            <strong>{t.ocrLowConfidenceTitle}</strong>
            <div className="small" style={{ marginTop: 4 }}>{t.ocrLowConfidenceBody}</div>
          </div>
        )}

        <label className="stack" style={{ gap: 6 }}>
          <div className="row-between">
            <span style={{ fontWeight: 600 }}>{t.ocrTextareaLabel}</span>
            {confidence !== null && (
              <span className={`badge ${lowConfidence ? 'caution' : 'beneficial'}`}>
                {t.ocrConfidenceLabel}: {confidence}%
              </span>
            )}
          </div>
          <textarea
            className="textarea"
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.ocrPlaceholder}
            data-testid="ocr-textarea"
          />
        </label>

        <button
          type="button"
          className="btn btn-primary"
          disabled={!text.trim() || processing}
          onClick={() => onAnalyzeResult(buildOcrProduct(text, lang, confidence))}
          data-testid="ocr-analyze-btn"
        >
          <FileScan size={18} aria-hidden="true" />
          {t.ocrAnalyzeBtn}
        </button>
      </section>
    </div>
  );
}
