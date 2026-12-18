import { AlertCircle, CheckCircle2, Download, FileText, Info, Loader2, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { FileDropzone } from '../components/FileDropzone';
import { usePendingFile } from '../components/PendingFileContext';
import { useToast } from '../components/ToastContext';
import {
  MAX_PDF_SIZE_BYTES,
  calcReductionPercent,
  formatBytes,
  sanitizeFilename,
  triggerDownload,
  validatePdfFile,
} from '../utils/fileValidation';
import {
  compressPdf,
  type PdfCompressResult,
  type PdfCompressionLevel,
} from '../utils/pdfProcessing';

const PDF_ACCEPT = {
  'application/pdf': ['.pdf'],
};

export function PdfCompressorTool() {
  const { consumePendingFile } = usePendingFile();
  const { showToast } = useToast();

  const [file, setFile] = useState<File | null>(null);
  const [level, setLevel] = useState<PdfCompressionLevel>('balanced');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PdfCompressResult | null>(null);

  const handleLoadFile = useCallback(
    (incoming: File) => {
      const check = validatePdfFile(incoming, MAX_PDF_SIZE_BYTES);
      if (!check.valid) {
        setError(check.error ?? 'Invalid PDF file.');
        showToast(check.error ?? 'Invalid PDF file.', 'error');
        return;
      }
      setFile(incoming);
      setResult(null);
      setError(null);
      showToast(`Selected ${incoming.name} (${formatBytes(incoming.size)}).`, 'success');
    },
    [showToast]
  );

  useEffect(() => {
    const incoming = consumePendingFile('pdf-compressor');
    if (incoming) handleLoadFile(incoming);
  }, [consumePendingFile, handleLoadFile]);

  const handleCompress = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    try {
      const res = await compressPdf(file, level);
      setResult(res);
      showToast(
        res.wasReduced
          ? 'PDF optimized successfully.'
          : 'PDF processed. See size note below.',
        res.wasReduced ? 'success' : 'info'
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'PDF optimization failed.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!result || !file) return;
    const filename = `${sanitizeFilename(file.name, 'document')}-optimized.pdf`;
    triggerDownload(result.blob, filename);
    showToast(`Downloaded ${filename}`, 'success');
  };

  const pct = result ? calcReductionPercent(result.originalBytes, result.processedBytes) : 0;

  return (
    <div className="space-y-6">
      {!file ? (
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
          <FileDropzone
            accept={PDF_ACCEPT}
            maxSize={MAX_PDF_SIZE_BYTES}
            title="Upload PDF to optimize"
            subtitle="Drag and drop a certificate or application PDF document"
            formatsHint="PDF only · Max 50 MB · Lossless browser-side optimization"
            onFilesAccepted={(files) => handleLoadFile(files[0])}
            onValidationError={(msg) => setError(msg)}
          />
          <p className="mt-4 text-xs leading-relaxed text-[#64748B]">
            Transparency note: Browser-side optimization cleans up PDF structure and metadata without reducing embedded scan image quality. If a PDF is mostly compressed phone photos, we will tell you honestly if its size cannot be reduced further.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5EAF0] pb-4">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2864DC]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#142B4A]">{file.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-[#64748B] tabular-nums">
                    {formatBytes(file.size)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setResult(null);
                  setError(null);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5EAF0] px-2.5 py-1.5 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#FAFBFC] hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <fieldset className="space-y-2.5">
              <legend className="text-xs font-semibold text-[#142B4A]">Optimization level</legend>
              {[
                {
                  id: 'structure' as const,
                  title: 'Structure only',
                  desc: 'Re-saves with compressed PDF object streams while preserving metadata.',
                },
                {
                  id: 'balanced' as const,
                  title: 'Balanced cleanup',
                  desc: 'Rebuilds pages cleanly into a new document to drop unreferenced objects.',
                },
                {
                  id: 'strong' as const,
                  title: 'Strong cleanup',
                  desc: 'Rebuilds document, compresses streams, and strips author/creator metadata.',
                },
              ].map((option) => (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                    level === option.id
                      ? 'border-[#2864DC] bg-[#EEF4FF]/60'
                      : 'border-[#E5EAF0] bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  <input
                    type="radio"
                    name="pdf-level"
                    value={option.id}
                    checked={level === option.id}
                    onChange={() => setLevel(option.id)}
                    className="mt-0.5 h-4 w-4 accent-[#2864DC]"
                  />
                  <span>
                    <span className="block text-sm font-medium text-[#142B4A]">{option.title}</span>
                    <span className="mt-0.5 block text-xs text-[#64748B]">{option.desc}</span>
                  </span>
                </label>
              ))}
            </fieldset>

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
              {isProcessing ? 'Optimizing PDF...' : 'Optimize PDF'}
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-7">
            {!result ? (
              <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FAFBFC] text-[#64748B] border border-[#E5EAF0]">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-semibold text-[#142B4A]">Ready to optimize</p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#64748B]">
                  Select an optimization level and click “Optimize PDF”. We will show exact original and output sizes without exaggerating results.
                </p>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-3 gap-4 border-b border-[#E5EAF0] pb-5">
                  <div>
                    <p className="text-xs text-[#64748B]">Original size</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#142B4A] tabular-nums">
                      {formatBytes(result.originalBytes)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Processed size</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#142B4A] tabular-nums">
                      {formatBytes(result.processedBytes)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Pages</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#142B4A] tabular-nums">
                      {result.pageCount}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    result.wasReduced
                      ? 'border-[#16845B]/25 bg-[#EFFAF5] text-[#126245]'
                      : 'border-[#B7791F]/30 bg-[#FEF8EB] text-[#8A5A14]'
                  }`}
                >
                  {result.wasReduced ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16845B]" aria-hidden="true" />
                  ) : (
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B7791F]" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {result.wasReduced
                        ? `Saved ${formatBytes(result.originalBytes - result.processedBytes)} (${pct}% smaller)`
                        : 'No lossless size reduction achieved'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed opacity-90">{result.note}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-[#E5EAF0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#64748B]">
                    {result.wasReduced
                      ? 'Your optimized PDF is ready to save.'
                      : 'You can still download the cleaned PDF or keep your original smaller file.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F53BD]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download PDF
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
