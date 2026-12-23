import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CameraOff,
  FileScan,
  Loader2,
  ScanBarcode,
  Search
} from 'lucide-react';
import { VERIFIED_OFF_SAMPLES } from '../data/samples';
import { STRINGS } from '../i18n/translations';
import { cleanBarcode, validateBarcode } from '../services/gtin';
import { lookupProductByBarcode, type BarcodeLookupResult } from '../services/openFoodFacts';
import type { AppLanguage, FoodProduct } from '../types/lume';

interface ScannerPageProps {
  lang: AppLanguage;
  onProductFound: (product: FoodProduct, sourceType: 'scan') => void;
  onGoToOcr: () => void;
}

type CameraStatus = 'idle' | 'starting' | 'active' | 'denied' | 'unavailable' | 'insecure' | 'error';

interface BarcodeDetectorLike {
  detect(source: HTMLVideoElement): Promise<Array<{ rawValue?: string }>>;
}

declare global {
  interface Window {
    BarcodeDetector?: new (options?: { formats?: string[] }) => BarcodeDetectorLike;
  }
}

export function ScannerPage({ lang, onProductFound, onGoToOcr }: ScannerPageProps) {
  const t = STRINGS[lang];
  const [cameraStatus, setCameraStatus] = useState<CameraStatus>('idle');
  const [cameraErrorDetail, setCameraErrorDetail] = useState<string>('');
  const [manualCode, setManualCode] = useState('');
  const [lookupState, setLookupState] = useState<
    | { kind: 'idle' }
    | { kind: 'loading'; barcode: string }
    | { kind: 'invalid'; message: string }
    | { kind: 'not_found'; barcode: string }
    | { kind: 'error'; message: string }
  >({ kind: 'idle' });

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const zxingStopRef = useRef<(() => void) | null>(null);
  const activeRef = useRef<boolean>(false);
  const lastScannedRef = useRef<{ code: string; at: number }>({ code: '', at: 0 });
  const isLookingUpRef = useRef<boolean>(false);

  const stopCamera = useCallback(() => {
    activeRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (zxingStopRef.current) {
      try {
        zxingStopRef.current();
      } catch {
        // Ignore scanner cleanup errors
      }
      zxingStopRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraStatus('idle');
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const performLookup = useCallback(
    async (rawCode: string) => {
      const validation = validateBarcode(rawCode);
      if (!validation.valid) {
        setLookupState({
          kind: 'invalid',
          message:
            validation.reason === 'invalid_checksum'
              ? t.invalidBarcodeChecksum
              : t.invalidBarcodeLength
        });
        return;
      }

      const now = Date.now();
      if (
        isLookingUpRef.current ||
        (lastScannedRef.current.code === validation.cleaned && now - lastScannedRef.current.at < 3000)
      ) {
        return;
      }

      isLookingUpRef.current = true;
      lastScannedRef.current = { code: validation.cleaned, at: now };
      setLookupState({ kind: 'loading', barcode: validation.cleaned });

      const result: BarcodeLookupResult = await lookupProductByBarcode(validation.cleaned, lang);
      isLookingUpRef.current = false;

      if (result.status === 'found') {
        stopCamera();
        setLookupState({ kind: 'idle' });
        onProductFound(result.product, 'scan');
      } else if (result.status === 'not_found') {
        setLookupState({ kind: 'not_found', barcode: result.barcode });
      } else if (result.status === 'rate_limited') {
        setLookupState({ kind: 'error', message: t.rateLimited });
      } else if (result.status === 'invalid') {
        setLookupState({ kind: 'invalid', message: t.invalidBarcodeChecksum });
      } else {
        setLookupState({ kind: 'error', message: t.networkError });
      }
    },
    [lang, onProductFound, stopCamera, t]
  );

  // Triggered directly from user click gesture (mandatory for iOS Safari & Android Chrome!)
  const handleActivateCamera = async () => {
    setCameraErrorDetail('');
    if (typeof window !== 'undefined' && !window.isSecureContext && window.location.hostname !== 'localhost') {
      setCameraStatus('insecure');
      return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      setCameraStatus('unavailable');
      return;
    }

    stopCamera();
    setCameraStatus('starting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      streamRef.current = stream;
      activeRef.current = true;
      setCameraStatus('active');

      // Attach stream to video element after render tick
      requestAnimationFrame(async () => {
        const video = videoRef.current;
        if (!video || !activeRef.current) return;
        video.srcObject = stream;
        video.setAttribute('playsinline', 'true'); // Required for iOS Safari inline video
        try {
          await video.play();
        } catch {
          // Some browsers autoplay muted streams immediately
        }

        // Strategy 1: Native BarcodeDetector API (fast on Android Chrome)
        if (typeof window.BarcodeDetector === 'function') {
          try {
            const detector = new window.BarcodeDetector({
              formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e']
            });
            const tick = async () => {
              if (!activeRef.current || !videoRef.current) return;
              if (videoRef.current.readyState >= 2 && !isLookingUpRef.current) {
                try {
                  const codes = await detector.detect(videoRef.current);
                  const raw = codes.find((c) => c.rawValue)?.rawValue;
                  if (raw) {
                    const v = validateBarcode(raw);
                    if (v.valid) {
                      void performLookup(v.cleaned);
                    }
                  }
                } catch {
                  // Ignore single frame detection error
                }
              }
              if (activeRef.current) {
                rafRef.current = requestAnimationFrame(tick);
              }
            };
            rafRef.current = requestAnimationFrame(tick);
            return;
          } catch {
            // Fall through to @zxing/browser fallback
          }
        }

        // Strategy 2: Lazy-loaded @zxing/browser fallback (iOS Safari, Firefox, Desktop)
        try {
          const { BrowserMultiFormatReader } = await import('@zxing/browser');
          const { BarcodeFormat, DecodeHintType } = await import('@zxing/library');
          if (!activeRef.current || !videoRef.current) return;

          const hints = new Map();
          hints.set(DecodeHintType.POSSIBLE_FORMATS, [
            BarcodeFormat.EAN_13,
            BarcodeFormat.EAN_8,
            BarcodeFormat.UPC_A,
            BarcodeFormat.UPC_E
          ]);
          const reader = new BrowserMultiFormatReader(hints);
          const controls = await reader.decodeFromStream(stream, videoRef.current, (result) => {
            if (!activeRef.current || !result) return;
            const raw = result.getText();
            const v = validateBarcode(raw);
            if (v.valid) {
              void performLookup(v.cleaned);
            }
          });
          zxingStopRef.current = () => controls.stop();
        } catch {
          // Camera preview stays active even if decoder library cannot initialize in headless env
        }
      });
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setCameraStatus('denied');
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') {
        setCameraStatus('unavailable');
      } else {
        setCameraStatus('error');
        setCameraErrorDetail(err instanceof Error ? err.message : '');
      }
    }
  };

  return (
    <div className="stack">
      <div>
        <h1>{t.scannerTitle}</h1>
        <p className="muted">{t.scannerSub}</p>
      </div>

      {/* Camera Card */}
      <section className="camera-box" aria-label={t.scannerTitle}>
        <div className="camera-viewport">
          {cameraStatus === 'active' || cameraStatus === 'starting' ? (
            <>
              <video ref={videoRef} muted playsInline autoPlay aria-label="Pré-visualização da câmara" />
              <div className="camera-guide" aria-hidden="true" />
            </>
          ) : (
            <div style={{ padding: 24, textAlign: 'center', maxWidth: 420 }}>
              <ScanBarcode size={44} color="#ffbf59" aria-hidden="true" style={{ marginBottom: 10 }} />
              <p style={{ color: '#f7f6f4', marginBottom: 6 }}>{t.cameraReadyHint}</p>
              {cameraStatus === 'denied' && (
                <p style={{ color: '#ffb4ab', fontSize: '0.86rem' }}>{t.cameraDenied}</p>
              )}
              {cameraStatus === 'unavailable' && (
                <p style={{ color: '#ffcb83', fontSize: '0.86rem' }}>{t.cameraUnavailable}</p>
              )}
              {cameraStatus === 'insecure' && (
                <p style={{ color: '#ffcb83', fontSize: '0.86rem' }}>{t.cameraInsecure}</p>
              )}
              {cameraStatus === 'error' && (
                <p style={{ color: '#ffb4ab', fontSize: '0.86rem' }}>
                  {t.cameraUnavailable} {cameraErrorDetail}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="row-between" style={{ padding: '14px 16px', background: '#181718' }}>
          <span style={{ fontSize: '0.84rem', color: '#dedee0', flex: 1 }}>
            {cameraStatus === 'active'
              ? t.cameraActiveHint
              : cameraStatus === 'starting'
                ? t.cameraStarting
                : 'EAN-13 · EAN-8 · UPC-A · GTIN-14'}
          </span>

          {cameraStatus === 'active' || cameraStatus === 'starting' ? (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={stopCamera}
              data-testid="stop-camera-btn"
            >
              <CameraOff size={16} aria-hidden="true" />
              {t.stopCamera}
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-gold btn-sm"
              onClick={handleActivateCamera}
              data-testid="activate-camera-btn"
            >
              <Camera size={16} aria-hidden="true" />
              {t.activateCamera}
            </button>
          )}
        </div>
      </section>

      {/* Manual barcode input */}
      <section className="card">
        <h2>{t.manualBarcodeTitle}</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void performLookup(manualCode);
          }}
          className="row"
          style={{ marginTop: 10, flexWrap: 'wrap' }}
        >
          <div className="input-wrap" style={{ flex: 1, minWidth: 210 }}>
            <Search size={18} color="var(--sub)" aria-hidden="true" />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={manualCode}
              onChange={(e) => {
                setManualCode(cleanBarcode(e.target.value).slice(0, 14));
                if (lookupState.kind !== 'idle') setLookupState({ kind: 'idle' });
              }}
              placeholder={t.manualBarcodePlaceholder}
              aria-label={t.manualBarcodeTitle}
              data-testid="manual-barcode-input"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={manualCode.length < 8 || lookupState.kind === 'loading'}
            data-testid="manual-barcode-submit"
          >
            {lookupState.kind === 'loading' ? (
              <Loader2 size={18} className="spin" aria-hidden="true" />
            ) : null}
            {t.lookupBtn}
          </button>
        </form>

        {/* Feedback states */}
        {lookupState.kind === 'loading' && (
          <p className="muted" style={{ marginTop: 12 }} role="status">
            {t.lookingUp} ({lookupState.barcode})
          </p>
        )}

        {lookupState.kind === 'invalid' && (
          <div className="alert-card ALLERGEN" style={{ marginTop: 12 }} role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <span>{lookupState.message}</span>
          </div>
        )}

        {lookupState.kind === 'error' && (
          <div className="alert-card ALLERGEN" style={{ marginTop: 12 }} role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <span>{lookupState.message}</span>
          </div>
        )}

        {lookupState.kind === 'not_found' && (
          <div className="card-soft" style={{ marginTop: 12 }} role="status">
            <h3>{t.notFoundTitle}</h3>
            <p className="muted">
              {t.barcodeLabel}: <strong>{lookupState.barcode}</strong> — {t.notFoundHint}
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={onGoToOcr}>
              <FileScan size={16} aria-hidden="true" />
              {t.tryOcrBtn}
            </button>
          </div>
        )}

        {/* Verified samples */}
        <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
          <div className="small" style={{ fontWeight: 600, marginBottom: 8 }}>
            {t.verifiedSamplesTitle}
          </div>
          <div className="row-wrap">
            {VERIFIED_OFF_SAMPLES.map((s) => (
              <button
                key={s.code}
                type="button"
                className="chip"
                onClick={() => {
                  setManualCode(s.code);
                  void performLookup(s.code);
                }}
              >
                {s.label[lang]} ({s.code})
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
