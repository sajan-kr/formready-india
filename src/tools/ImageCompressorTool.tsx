import { AlertCircle, CheckCircle2, Download, Info, Loader2, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { FileDropzone } from '../components/FileDropzone';
import { usePendingFile } from '../components/PendingFileContext';
import { useToast } from '../components/ToastContext';
import {
  MAX_IMAGE_SIZE_BYTES,
  calcReductionPercent,
  formatBytes,
  mimeToExtension,
  sanitizeFilename,
  triggerDownload,
  validateImageFile,
} from '../utils/fileValidation';
import { compressImageFile, loadImageElement } from '../utils/imageProcessing';

const IMAGE_ACCEPT = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
};

interface CompressedResult {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  mimeType: string;
}

export function ImageCompressorTool() {
  const { consumePendingFile } = usePendingFile();
  const { showToast } = useToast();

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [naturalWidth, setNaturalWidth] = useState(0);
  const [naturalHeight, setNaturalHeight] = useState(0);

  const [quality, setQuality] = useState(72);
  const [maxDimension, setMaxDimension] = useState<string>('');
  const [outputFormat, setOutputFormat] = useState<'original' | 'image/jpeg' | 'image/webp' | 'image/png'>('original');

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompressedResult | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    };
  }, [sourceUrl]);

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  const handleLoadFile = useCallback(
    async (file: File) => {
      const check = validateImageFile(file, MAX_IMAGE_SIZE_BYTES);
      if (!check.valid) {
        setError(check.error ?? 'Invalid image file.');
        showToast(check.error ?? 'Invalid image file.', 'error');
        return;
      }

      setError(null);
      setResult((prev) => {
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
        showToast(`Loaded ${file.name} (${formatBytes(file.size)}).`, 'success');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to read image.';
        setError(msg);
        showToast(msg, 'error');
      }
    },
    [showToast]
  );

  useEffect(() => {
    const incoming = consumePendingFile('image-compressor');
    if (incoming) void handleLoadFile(incoming);
  }, [consumePendingFile, handleLoadFile]);

  const handleCompress = async () => {
    if (!sourceFile) return;

    const parsedMaxDim = maxDimension.trim() ? Number(maxDimension) : undefined;
    if (parsedMaxDim !== undefined && (Number.isNaN(parsedMaxDim) || parsedMaxDim < 50)) {
      setError('Maximum width/height limit must be at least 50 pixels (or leave empty).');
      return;
    }

    setIsProcessing(true);
    setError(null);
    try {
      const compressed = await compressImageFile(sourceFile, {
        quality: quality / 100,
        maxWidthOrHeight: parsedMaxDim,
        outputFormat,
      });

      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return compressed;
      });
      showToast('Compression finished. Compare before and after sizes.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Image compression failed.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!result || !sourceFile) return;
    const ext = mimeToExtension(result.mimeType);
    const filename = `${sanitizeFilename(sourceFile.name, 'image')}-compressed.${ext}`;
    triggerDownload(result.blob, filename);
    showToast(`Downloaded ${filename}`, 'success');
  };

  const savingsPct = result && sourceFile ? calcReductionPercent(sourceFile.size, result.blob.size) : 0;

  return (
    <div className="space-y-6">
      {!sourceFile ? (
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
          <FileDropzone
            accept={IMAGE_ACCEPT}
            maxSize={MAX_IMAGE_SIZE_BYTES}
            title="Upload image to compress"
            subtitle="Drag and drop a JPG, PNG, or WebP photo or scanned sheet"
            formatsHint="Maximum size 15 MB · Local browser compression"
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
                  setResult(null);
                  setError(null);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5EAF0] px-2.5 py-1.5 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#FAFBFC] hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="comp-quality" className="font-medium text-[#202938]">
                  Compression quality
                </label>
                <span className="font-mono font-semibold text-[#142B4A] tabular-nums">{quality}%</span>
              </div>
              <input
                id="comp-quality"
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-2 w-full accent-[#2864DC]"
              />
              <div className="mt-1 flex justify-between text-xs text-[#64748B]">
                <span>Smaller file</span>
                <span>Higher detail</span>
              </div>
            </div>

            <div>
              <label htmlFor="comp-format" className="block text-xs font-medium text-[#202938]">
                Output format
              </label>
              <select
                id="comp-format"
                value={outputFormat}
                onChange={(e) =>
                  setOutputFormat(
                    e.target.value as 'original' | 'image/jpeg' | 'image/webp' | 'image/png'
                  )
                }
                className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#142B4A] focus:border-[#2864DC] focus:outline-none"
              >
                <option value="original">Keep original format</option>
                <option value="image/jpeg">Convert to JPG (best for photos)</option>
                <option value="image/webp">Convert to WebP</option>
                <option value="image/png">Keep / Convert to PNG</option>
              </select>
            </div>

            <div>
              <label htmlFor="comp-maxdim" className="block text-xs font-medium text-[#202938]">
                Optional max width or height (px)
              </label>
              <input
                id="comp-maxdim"
                type="number"
                min={50}
                max={6000}
                placeholder="Leave blank to keep original dimensions"
                value={maxDimension}
                onChange={(e) => setMaxDimension(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3 py-2 font-mono text-sm text-[#142B4A] tabular-nums placeholder:font-sans placeholder:text-[#94A3B8] focus:border-[#2864DC] focus:outline-none"
              />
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
              onClick={() => void handleCompress()}
              disabled={isProcessing}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33] disabled:opacity-60"
            >
              {isProcessing && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {isProcessing ? 'Compressing...' : 'Compress image'}
            </button>
          </div>

          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-7">
            {result && (
              <div className="mb-6 grid grid-cols-3 gap-4 border-b border-[#E5EAF0] pb-5">
                <div>
                  <p className="text-xs text-[#64748B]">Original size</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#142B4A] tabular-nums">
                    {formatBytes(sourceFile.size)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Compressed size</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#142B4A] tabular-nums">
                    {formatBytes(result.blob.size)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Size change</p>
                  <p
                    className={`mt-1 font-mono text-base font-semibold tabular-nums ${
                      savingsPct > 0 ? 'text-[#16845B]' : 'text-[#B7791F]'
                    }`}
                  >
                    {savingsPct > 0 ? `-${savingsPct}%` : savingsPct < 0 ? `+${Math.abs(savingsPct)}%` : '0%'}
                  </p>
                </div>
              </div>
            )}

            {result && savingsPct <= 0 && (
              <div className="mb-5 flex items-start gap-2 rounded-xl border border-[#B7791F]/30 bg-[#FEF8EB] px-3.5 py-2.5 text-xs text-[#8A5A14]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" aria-hidden="true" />
                <span>
                  This file did not shrink with the current settings (common with already compressed JPG or lossless PNG files). Try lowering quality, setting a max dimension, or converting to JPG.
                </span>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#64748B]">Before</p>
                <div className="checkerboard-bg mt-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-[#E5EAF0] p-2">
                  {sourceUrl && (
                    <img
                      src={sourceUrl}
                      alt="Original image before compression"
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </div>
                <p className="mt-2 font-mono text-xs text-[#64748B] tabular-nums">
                  {naturalWidth} × {naturalHeight} px · {formatBytes(sourceFile.size)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#64748B]">After</p>
                <div className="checkerboard-bg mt-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-[#E5EAF0] p-2">
                  {result ? (
                    <img
                      src={result.url}
                      alt="Compressed image preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <p className="px-4 text-center text-xs text-[#64748B]">
                      Click “Compress image” to inspect quality and size reduction.
                    </p>
                  )}
                </div>
                {result && (
                  <p className="mt-2 font-mono text-xs font-medium text-[#142B4A] tabular-nums">
                    {result.width} × {result.height} px · {formatBytes(result.blob.size)} ·{' '}
                    {mimeToExtension(result.mimeType).toUpperCase()}
                  </p>
                )}
              </div>
            </div>

            {result && (
              <div
                className={`mt-6 flex flex-col gap-3 rounded-xl border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
                  savingsPct > 0
                    ? 'border-[#16845B]/25 bg-[#EFFAF5]'
                    : 'border-[#E5EAF0] bg-[#FAFBFC]'
                }`}
              >
                <div
                  className={`flex items-start gap-2.5 text-xs ${
                    savingsPct > 0 ? 'text-[#126245]' : 'text-[#64748B]'
                  }`}
                >
                  {savingsPct > 0 ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16845B]" aria-hidden="true" />
                  ) : (
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                  )}
                  <span>
                    {savingsPct > 0
                      ? `Reduced by ${savingsPct}%. Confirm text, roll numbers, and edges remain crisp before uploading.`
                      : 'Confirm text, roll numbers, and edges remain crisp before uploading.'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F53BD]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download compressed image
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
