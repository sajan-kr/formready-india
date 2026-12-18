import { AlertCircle, Download, Info, Loader2, Trash2 } from 'lucide-react';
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
import { convertImageFormat, loadImageElement } from '../utils/imageProcessing';

const IMAGE_ACCEPT = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
};

interface ConvertedOutput {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  mimeType: string;
}

export function ImageConverterTool() {
  const { consumePendingFile } = usePendingFile();
  const { showToast } = useToast();

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [naturalWidth, setNaturalWidth] = useState(0);
  const [naturalHeight, setNaturalHeight] = useState(0);

  const [targetFormat, setTargetFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');
  const [quality, setQuality] = useState(90);
  const [bgFill, setBgFill] = useState('#ffffff');

  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<ConvertedOutput | null>(null);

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
        // Default target to a different format for convenience
        if (file.type === 'image/jpeg') {
          setTargetFormat('image/png');
        } else {
          setTargetFormat('image/jpeg');
        }
        showToast(`Loaded ${file.name}. Choose a target format to convert.`, 'success');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to read image.';
        setError(msg);
        showToast(msg, 'error');
      }
    },
    [showToast]
  );

  useEffect(() => {
    const incoming = consumePendingFile('image-converter');
    if (incoming) void handleLoadFile(incoming);
  }, [consumePendingFile, handleLoadFile]);

  const handleConvert = async () => {
    if (!sourceFile) return;
    setIsConverting(true);
    setError(null);

    try {
      const converted = await convertImageFormat(sourceFile, {
        outputFormat: targetFormat,
        quality: quality / 100,
        backgroundColor: targetFormat === 'image/jpeg' ? bgFill : 'transparent',
      });
      setOutput((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return converted;
      });
      showToast(`Converted to ${mimeToExtension(targetFormat).toUpperCase()}.`, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Image conversion failed.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setIsConverting(false);
    }
  };

  const handleDownload = () => {
    if (!output || !sourceFile) return;
    const ext = mimeToExtension(output.mimeType);
    const filename = `${sanitizeFilename(sourceFile.name, 'image')}.${ext}`;
    triggerDownload(output.blob, filename);
    showToast(`Downloaded ${filename}`, 'success');
  };

  const sizeDiff = output && sourceFile ? calcReductionPercent(sourceFile.size, output.blob.size) : 0;

  return (
    <div className="space-y-6">
      {!sourceFile ? (
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
          <FileDropzone
            accept={IMAGE_ACCEPT}
            maxSize={MAX_IMAGE_SIZE_BYTES}
            title="Upload image to convert format"
            subtitle="Switch cleanly between JPG, PNG, and WebP formats"
            formatsHint="JPG, JPEG, PNG, or WebP · Max 15 MB · Local browser conversion"
            onFilesAccepted={(files) => void handleLoadFile(files[0])}
            onValidationError={(msg) => setError(msg)}
          />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5EAF0] pb-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#202938]">{sourceFile.name}</p>
                <p className="mt-0.5 font-mono text-xs text-[#64748B] tabular-nums">
                  {naturalWidth} × {naturalHeight} px · {formatBytes(sourceFile.size)} ·{' '}
                  {mimeToExtension(sourceFile.type).toUpperCase()}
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
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#E5EAF0] px-2.5 py-1.5 text-xs font-medium text-[#64748B] hover:bg-[#FAFBFC] hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <fieldset className="space-y-2.5">
              <legend className="text-xs font-semibold text-[#202938]">Convert to format</legend>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { value: 'image/jpeg', label: 'JPG' },
                    { value: 'image/png', label: 'PNG' },
                    { value: 'image/webp', label: 'WebP' },
                  ] as const
                ).map((fmt) => (
                  <button
                    key={fmt.value}
                    type="button"
                    onClick={() => setTargetFormat(fmt.value)}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
                      targetFormat === fmt.value
                        ? 'border-[#2864DC] bg-[#EEF4FF] text-[#142B4A]'
                        : 'border-[#E5EAF0] bg-white text-[#64748B] hover:border-slate-300 hover:text-[#202938]'
                    }`}
                    aria-pressed={targetFormat === fmt.value}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {targetFormat !== 'image/png' && (
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="conv-quality" className="font-medium text-[#202938]">
                    Export quality
                  </label>
                  <span className="font-mono font-semibold text-[#142B4A] tabular-nums">
                    {quality}%
                  </span>
                </div>
                <input
                  id="conv-quality"
                  type="range"
                  min={20}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="mt-2 w-full accent-[#2864DC]"
                />
              </div>
            )}

            {targetFormat === 'image/jpeg' && (
              <div>
                <label htmlFor="conv-bg" className="block text-xs font-medium text-[#202938]">
                  Background fill for transparent pixels
                </label>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    id="conv-bg"
                    type="color"
                    value={bgFill}
                    onChange={(e) => setBgFill(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded border border-[#E5EAF0] bg-white p-0.5"
                  />
                  <span className="font-mono text-xs text-[#64748B]">{bgFill.toUpperCase()}</span>
                </div>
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
              onClick={() => void handleConvert()}
              disabled={isConverting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1C3A63] disabled:opacity-60"
            >
              {isConverting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {isConverting ? 'Converting...' : `Convert to ${mimeToExtension(targetFormat).toUpperCase()}`}
            </button>
          </div>

          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-7">
            {output && (
              <div className="mb-5 grid grid-cols-3 gap-4 border-b border-[#E5EAF0] pb-4">
                <div>
                  <p className="text-xs text-[#64748B]">Original</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#202938] tabular-nums">
                    {formatBytes(sourceFile.size)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Converted</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#202938] tabular-nums">
                    {formatBytes(output.blob.size)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Size change</p>
                  <p
                    className={`mt-1 font-mono text-base font-semibold tabular-nums ${
                      sizeDiff > 0 ? 'text-[#16845B]' : 'text-[#B7791F]'
                    }`}
                  >
                    {sizeDiff > 0 ? `-${sizeDiff}%` : sizeDiff < 0 ? `+${Math.abs(sizeDiff)}%` : '0%'}
                  </p>
                </div>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#64748B]">Original</p>
                <div className="checkerboard-bg mt-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-[#E5EAF0] p-2">
                  {sourceUrl && (
                    <img
                      src={sourceUrl}
                      alt="Original image preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#64748B]">Converted output</p>
                <div className="checkerboard-bg mt-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-[#E5EAF0] p-2">
                  {output ? (
                    <img
                      src={output.url}
                      alt="Converted image preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <p className="px-4 text-center text-xs text-[#64748B]">
                      Click convert to inspect output format and file size.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {targetFormat === 'image/png' && output && output.blob.size > sourceFile.size && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F]" aria-hidden="true" />
                <span>PNG is lossless, so converting from JPG or WebP usually increases file size.</span>
              </div>
            )}

            {output && (
              <div className="mt-6 flex flex-col gap-3 border-t border-[#E5EAF0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#64748B]">
                  {output.width} × {output.height} px · {mimeToExtension(output.mimeType).toUpperCase()}
                </p>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F53BD]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download {mimeToExtension(output.mimeType).toUpperCase()}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
