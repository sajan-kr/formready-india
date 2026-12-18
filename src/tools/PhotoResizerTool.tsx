import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Lock,
  RefreshCw,
  Trash2,
  Unlock,
} from 'lucide-react';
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
import { loadImageElement, resizeImage } from '../utils/imageProcessing';

const IMAGE_ACCEPT = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
};

interface ProcessedOutput {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  format: 'image/jpeg' | 'image/png' | 'image/webp';
}

export function PhotoResizerTool() {
  const { consumePendingFile } = usePendingFile();
  const { showToast } = useToast();

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [naturalWidth, setNaturalWidth] = useState(0);
  const [naturalHeight, setNaturalHeight] = useState(0);

  const [targetWidth, setTargetWidth] = useState<number>(350);
  const [targetHeight, setTargetHeight] = useState<number>(450);
  const [lockRatio, setLockRatio] = useState(true);
  const [outputFormat, setOutputFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');
  const [quality, setQuality] = useState(85);

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<ProcessedOutput | null>(null);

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
        setError(check.error ?? 'Invalid image file.');
        showToast(check.error ?? 'Invalid image file.', 'error');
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
        setTargetWidth(img.naturalWidth);
        setTargetHeight(img.naturalHeight);
        showToast(`Loaded ${file.name} (${img.naturalWidth} × ${img.naturalHeight} px).`, 'success');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Could not decode image file.';
        setError(msg);
        showToast(msg, 'error');
      }
    },
    [showToast]
  );

  useEffect(() => {
    const incoming = consumePendingFile('photo-resizer');
    if (incoming) {
      void handleLoadFile(incoming);
    }
  }, [consumePendingFile, handleLoadFile]);

  const handleWidthChange = (raw: string) => {
    const num = Math.max(0, Math.min(6000, Number(raw) || 0));
    setTargetWidth(num);
    if (lockRatio && naturalWidth > 0 && naturalHeight > 0 && num > 0) {
      setTargetHeight(Math.max(10, Math.round((num * naturalHeight) / naturalWidth)));
    }
  };

  const handleHeightChange = (raw: string) => {
    const num = Math.max(0, Math.min(6000, Number(raw) || 0));
    setTargetHeight(num);
    if (lockRatio && naturalWidth > 0 && naturalHeight > 0 && num > 0) {
      setTargetWidth(Math.max(10, Math.round((num * naturalWidth) / naturalHeight)));
    }
  };

  const handleProcess = async () => {
    if (!sourceFile) return;
    if (targetWidth < 10 || targetHeight < 10) {
      setError('Width and height must both be at least 10 pixels.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    try {
      const res = await resizeImage(sourceFile, {
        width: targetWidth,
        height: targetHeight,
        outputFormat,
        quality: quality / 100,
      });
      setOutput((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return {
          blob: res.blob,
          url: res.url,
          width: res.width,
          height: res.height,
          format: outputFormat,
        };
      });
      showToast('Photo resized and ready to download.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to resize image.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!output || !sourceFile) return;
    const ext = mimeToExtension(output.format);
    const filename = `${sanitizeFilename(sourceFile.name, 'photo')}-${output.width}x${output.height}.${ext}`;
    triggerDownload(output.blob, filename);
    showToast(`Downloaded ${filename}`, 'success');
  };

  const handleReset = () => {
    setSourceFile(null);
    setSourceUrl(null);
    setNaturalWidth(0);
    setNaturalHeight(0);
    setOutput(null);
    setError(null);
  };

  const applyPreset = (w: number, h: number) => {
    setLockRatio(false);
    setTargetWidth(w);
    setTargetHeight(h);
  };

  return (
    <div className="space-y-6">
      {!sourceFile ? (
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
          <FileDropzone
            accept={IMAGE_ACCEPT}
            maxSize={MAX_IMAGE_SIZE_BYTES}
            title="Upload photograph to resize"
            subtitle="Drag and drop a JPG, JPEG, PNG, or WebP file here"
            formatsHint="Maximum size 15 MB · Processed locally in your browser"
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
                onClick={handleReset}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5EAF0] px-2.5 py-1.5 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#FAFBFC] hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="photo-width" className="block text-xs font-medium text-[#202938]">
                  Width (px)
                </label>
                <input
                  id="photo-width"
                  type="number"
                  min={10}
                  max={6000}
                  value={targetWidth || ''}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3 py-2 font-mono text-sm text-[#142B4A] tabular-nums focus:border-[#2864DC] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="photo-height" className="block text-xs font-medium text-[#202938]">
                  Height (px)
                </label>
                <input
                  id="photo-height"
                  type="number"
                  min={10}
                  max={6000}
                  value={targetHeight || ''}
                  onChange={(e) => handleHeightChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3 py-2 font-mono text-sm text-[#142B4A] tabular-nums focus:border-[#2864DC] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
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
                {lockRatio ? (
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {lockRatio ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setTargetWidth(naturalWidth);
                  setTargetHeight(naturalHeight);
                  setLockRatio(true);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#142B4A]"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                Original size
              </button>
            </div>

            <div>
              <p className="text-xs font-medium text-[#202938]">Quick dimensions (optional)</p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Sample pixel sizes only — confirm exact exam requirements in the official notice.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  { label: '200 × 230', w: 200, h: 230 },
                  { label: '350 × 450', w: 350, h: 450 },
                  { label: '413 × 531', w: 413, h: 531 },
                  { label: '500 × 500', w: 500, h: 500 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset.w, preset.h)}
                    className="rounded-xl border border-[#E5EAF0] bg-[#FAFBFC] px-2.5 py-1.5 font-mono text-xs text-[#202938] tabular-nums transition-colors hover:border-[#2864DC] hover:bg-[#EEF4FF] hover:text-[#142B4A]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="photo-format" className="block text-xs font-medium text-[#202938]">
                Output format
              </label>
              <select
                id="photo-format"
                value={outputFormat}
                onChange={(e) =>
                  setOutputFormat(e.target.value as 'image/jpeg' | 'image/png' | 'image/webp')
                }
                className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#142B4A] focus:border-[#2864DC] focus:outline-none"
              >
                <option value="image/jpeg">JPG (.jpg)</option>
                <option value="image/png">PNG (.png)</option>
                <option value="image/webp">WebP (.webp)</option>
              </select>
            </div>

            {outputFormat !== 'image/png' && (
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="photo-quality" className="font-medium text-[#202938]">
                    Export quality
                  </label>
                  <span className="font-mono font-medium text-[#142B4A] tabular-nums">{quality}%</span>
                </div>
                <input
                  id="photo-quality"
                  type="range"
                  min={20}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="mt-2 w-full accent-[#2864DC]"
                />
              </div>
            )}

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
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isProcessing && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {isProcessing ? 'Resizing...' : 'Resize photograph'}
            </button>
          </div>

          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#64748B]">Original</p>
                <div className="checkerboard-bg mt-2 flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl border border-[#E5EAF0] p-2">
                  {sourceUrl && (
                    <img
                      src={sourceUrl}
                      alt="Original uploaded photograph preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </div>
                <p className="mt-2 font-mono text-xs text-[#64748B] tabular-nums">
                  {naturalWidth} × {naturalHeight} px · {formatBytes(sourceFile.size)}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#64748B]">Resized output</p>
                <div className="checkerboard-bg mt-2 flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl border border-[#E5EAF0] p-2">
                  {output ? (
                    <img
                      src={output.url}
                      alt="Resized photograph preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <p className="px-4 text-center text-xs text-[#64748B]">
                      Click “Resize photograph” to preview your output.
                    </p>
                  )}
                </div>
                {output && (
                  <p className="mt-2 font-mono text-xs font-medium text-[#142B4A] tabular-nums">
                    {output.width} × {output.height} px · {formatBytes(output.blob.size)} ·{' '}
                    {mimeToExtension(output.format).toUpperCase()}
                  </p>
                )}
              </div>
            </div>

            {output && (
              <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#16845B]/25 bg-[#EFFAF5] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5 text-xs text-[#126245]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16845B]" aria-hidden="true" />
                  <span>
                    Ready to download ({output.width} × {output.height} px ·{' '}
                    {formatBytes(output.blob.size)}). Verify framing and legibility before portal upload.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F53BD]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download image
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
