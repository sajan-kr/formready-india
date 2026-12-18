import { AlertCircle, CheckCircle2, Download, Loader2, Lock, Trash2, Unlock } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { FileDropzone } from '../components/FileDropzone';
import { usePendingFile } from '../components/PendingFileContext';
import { useToast } from '../components/ToastContext';
import {
  MAX_IMAGE_SIZE_BYTES,
  formatBytes,
  mimeToExtension,
  sanitizeFilename,
  triggerDownload,
  validateImageFile,
} from '../utils/fileValidation';
import { loadImageElement, processSignature } from '../utils/imageProcessing';

const IMAGE_ACCEPT = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
};

interface ProcessedSig {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  mime: string;
}

export function SignatureResizerTool() {
  const { consumePendingFile } = usePendingFile();
  const { showToast } = useToast();

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [naturalWidth, setNaturalWidth] = useState(0);
  const [naturalHeight, setNaturalHeight] = useState(0);

  const [targetWidth, setTargetWidth] = useState(300);
  const [targetHeight, setTargetHeight] = useState(120);
  const [lockRatio, setLockRatio] = useState(true);
  const [removeWhiteBg, setRemoveWhiteBg] = useState(false);
  const [threshold, setThreshold] = useState(215);
  const [transparentBg, setTransparentBg] = useState(false);
  const [enhanceContrast, setEnhanceContrast] = useState(true);
  const [outputFormat, setOutputFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');
  const [quality, setQuality] = useState(80);

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<ProcessedSig | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    };
  }, [sourceUrl]);

  useEffect(() => {
    return () => {
      if (output?.url) URL.revokeObjectURL(output.url);
    };
  }, [output]);

  const handleLoadFile = useCallback(
    async (file: File) => {
      const check = validateImageFile(file, MAX_IMAGE_SIZE_BYTES);
      if (!check.valid) {
        setError(check.error ?? 'Invalid signature image.');
        showToast(check.error ?? 'Invalid signature image.', 'error');
        return;
      }

      setError(null);
      setOutput((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return null;
      });

      try {
        const img = await loadImageElement(file);
        const objUrl = URL.createObjectURL(file);
        setSourceUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return objUrl;
        });
        setSourceFile(file);
        setNaturalWidth(img.naturalWidth);
        setNaturalHeight(img.naturalHeight);
        // Pick a sensible initial dimension preserving aspect ratio
        const width = Math.min(img.naturalWidth, 400);
        const height = Math.max(20, Math.round((width * img.naturalHeight) / img.naturalWidth));
        setTargetWidth(width);
        setTargetHeight(height);
        showToast(`Signature image loaded (${img.naturalWidth} × ${img.naturalHeight} px).`, 'success');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Could not read image.';
        setError(msg);
        showToast(msg, 'error');
      }
    },
    [showToast]
  );

  useEffect(() => {
    const incoming = consumePendingFile('signature-resizer');
    if (incoming) void handleLoadFile(incoming);
  }, [consumePendingFile, handleLoadFile]);

  const handleWidthChange = (raw: string) => {
    const num = Math.max(0, Math.min(4000, Number(raw) || 0));
    setTargetWidth(num);
    if (lockRatio && naturalWidth > 0 && naturalHeight > 0 && num > 0) {
      setTargetHeight(Math.max(15, Math.round((num * naturalHeight) / naturalWidth)));
    }
  };

  const handleHeightChange = (raw: string) => {
    const num = Math.max(0, Math.min(4000, Number(raw) || 0));
    setTargetHeight(num);
    if (lockRatio && naturalWidth > 0 && naturalHeight > 0 && num > 0) {
      setTargetWidth(Math.max(20, Math.round((num * naturalWidth) / naturalHeight)));
    }
  };

  const handleProcess = async () => {
    if (!sourceFile) return;
    if (targetWidth < 20 || targetHeight < 15) {
      setError('Minimum signature dimensions are 20 × 15 pixels.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    try {
      const effectiveFormat =
        removeWhiteBg && transparentBg && outputFormat === 'image/jpeg'
          ? 'image/png'
          : outputFormat;

      const res = await processSignature(sourceFile, {
        width: targetWidth,
        height: targetHeight,
        removeWhiteBg,
        threshold,
        enhanceContrast,
        transparentBg,
        outputFormat: effectiveFormat,
        quality: quality / 100,
      });

      setOutput((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return {
          blob: res.blob,
          url: res.url,
          width: res.width,
          height: res.height,
          mime: effectiveFormat,
        };
      });
      showToast('Signature processed successfully.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Signature processing failed.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!output || !sourceFile) return;
    const ext = mimeToExtension(output.mime);
    const filename = `${sanitizeFilename(sourceFile.name, 'signature')}-${output.width}x${output.height}.${ext}`;
    triggerDownload(output.blob, filename);
    showToast(`Downloaded ${filename}`, 'success');
  };

  return (
    <div className="space-y-6">
      {!sourceFile ? (
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
          <FileDropzone
            accept={IMAGE_ACCEPT}
            maxSize={MAX_IMAGE_SIZE_BYTES}
            title="Upload scanned signature image"
            subtitle="Best results with dark ink photographed on evenly lit plain white paper"
            formatsHint="JPG, JPEG, PNG, or WebP · Max 15 MB · Local browser processing"
            onFilesAccepted={(files) => void handleLoadFile(files[0])}
            onValidationError={(msg) => setError(msg)}
          />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5EAF0] pb-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#142B4A]">{sourceFile.name}</p>
                <p className="mt-0.5 font-mono text-xs text-[#64748B] tabular-nums">
                  {naturalWidth} × {naturalHeight} px · {formatBytes(sourceFile.size)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSourceFile(null);
                  setSourceUrl(null);
                  setOutput(null);
                  setError(null);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5EAF0] px-2.5 py-1.5 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#FAFBFC] hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="sig-width" className="block text-xs font-medium text-[#202938]">
                  Width (px)
                </label>
                <input
                  id="sig-width"
                  type="number"
                  min={20}
                  max={4000}
                  value={targetWidth || ''}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3 py-2 font-mono text-sm text-[#142B4A] tabular-nums focus:border-[#2864DC] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="sig-height" className="block text-xs font-medium text-[#202938]">
                  Height (px)
                </label>
                <input
                  id="sig-height"
                  type="number"
                  min={15}
                  max={4000}
                  value={targetHeight || ''}
                  onChange={(e) => handleHeightChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3 py-2 font-mono text-sm text-[#142B4A] tabular-nums focus:border-[#2864DC] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLockRatio((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                lockRatio
                  ? 'border-[#C7DBFF] bg-[#EEF4FF] text-[#142B4A]'
                  : 'border-[#E5EAF0] bg-white text-[#64748B] hover:bg-[#FAFBFC]'
              }`}
              aria-pressed={lockRatio}
            >
              {lockRatio ? <Lock className="h-3.5 w-3.5" aria-hidden="true" /> : <Unlock className="h-3.5 w-3.5" aria-hidden="true" />}
              {lockRatio ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
            </button>

            <div className="space-y-3 border-t border-[#E5EAF0] pt-4">
              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={removeWhiteBg}
                  onChange={(e) => setRemoveWhiteBg(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] accent-[#2864DC]"
                />
                <span className="text-xs leading-snug text-[#202938]">
                  <strong className="font-semibold text-[#142B4A]">
                    Clean white paper background (threshold-based)
                  </strong>
                  <span className="mt-0.5 block text-[#64748B]">
                    Converts bright paper pixels to pure white or transparent. Works best on simple white paper—not complex or heavily shadowed backgrounds.
                  </span>
                </span>
              </label>

              {removeWhiteBg && (
                <div className="space-y-3 pl-6">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="sig-threshold" className="font-medium text-[#202938]">
                        Brightness threshold
                      </label>
                      <span className="font-mono text-[#142B4A] tabular-nums">{threshold}</span>
                    </div>
                    <input
                      id="sig-threshold"
                      type="range"
                      min={140}
                      max={250}
                      value={threshold}
                      onChange={(e) => setThreshold(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#2864DC]"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-2 text-xs text-[#202938]">
                    <input
                      type="checkbox"
                      checked={transparentBg}
                      onChange={(e) => setTransparentBg(e.target.checked)}
                      className="h-4 w-4 rounded border-[#CBD5E1] accent-[#2864DC]"
                    />
                    <span>Make background transparent (switches JPG export to PNG)</span>
                  </label>
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2 text-xs text-[#202938]">
                <input
                  type="checkbox"
                  checked={enhanceContrast}
                  onChange={(e) => setEnhanceContrast(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD5E1] accent-[#2864DC]"
                />
                <span>Slightly darken ink strokes for clearer visibility</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-[#E5EAF0] pt-4">
              <div>
                <label htmlFor="sig-format" className="block text-xs font-medium text-[#202938]">
                  Format
                </label>
                <select
                  id="sig-format"
                  value={outputFormat}
                  onChange={(e) =>
                    setOutputFormat(e.target.value as 'image/jpeg' | 'image/png' | 'image/webp')
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#142B4A] focus:border-[#2864DC] focus:outline-none"
                >
                  <option value="image/jpeg">JPG</option>
                  <option value="image/png">PNG</option>
                  <option value="image/webp">WebP</option>
                </select>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="sig-quality" className="font-medium text-[#202938]">
                    Quality
                  </label>
                  <span className="font-mono text-[#142B4A] tabular-nums">{quality}%</span>
                </div>
                <input
                  id="sig-quality"
                  type="range"
                  min={20}
                  max={100}
                  disabled={outputFormat === 'image/png' || (removeWhiteBg && transparentBg)}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="mt-3 w-full accent-[#2864DC] disabled:opacity-40"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleProcess()}
              disabled={isProcessing}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33] disabled:opacity-60"
            >
              {isProcessing && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {isProcessing ? 'Processing signature...' : 'Process signature'}
            </button>
          </div>

          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-7">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#64748B]">Original signature</p>
                <div className="checkerboard-bg mt-2 flex h-44 items-center justify-center overflow-hidden rounded-xl border border-[#E5EAF0] p-4">
                  {sourceUrl && (
                    <img
                      src={sourceUrl}
                      alt="Original signature preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </div>
                <p className="mt-1.5 font-mono text-xs text-[#64748B] tabular-nums">
                  {naturalWidth} × {naturalHeight} px · {formatBytes(sourceFile.size)}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#64748B]">Processed signature</p>
                <div className="checkerboard-bg mt-2 flex h-44 items-center justify-center overflow-hidden rounded-xl border border-[#E5EAF0] p-4">
                  {output ? (
                    <img
                      src={output.url}
                      alt="Processed signature preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <p className="text-center text-xs text-[#64748B]">
                      Click “Process signature” to preview cleaned and resized output.
                    </p>
                  )}
                </div>
                {output && (
                  <p className="mt-1.5 font-mono text-xs font-medium text-[#142B4A] tabular-nums">
                    {output.width} × {output.height} px · {formatBytes(output.blob.size)} ·{' '}
                    {mimeToExtension(output.mime).toUpperCase()}
                  </p>
                )}
              </div>
            </div>

            {output && (
              <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#16845B]/25 bg-[#EFFAF5] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5 text-xs text-[#126245]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16845B]" aria-hidden="true" />
                  <span>
                    Signature ready ({output.width} × {output.height} px · {formatBytes(output.blob.size)}). Check every pen stroke before uploading.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F53BD]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download signature
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
