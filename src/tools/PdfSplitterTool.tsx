import { AlertCircle, Archive, Download, FileText, Loader2, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { FileDropzone } from '../components/FileDropzone';
import { usePendingFile } from '../components/PendingFileContext';
import { useToast } from '../components/ToastContext';
import {
  MAX_PDF_SIZE_BYTES,
  formatBytes,
  sanitizeFilename,
  triggerDownload,
  validatePdfFile,
} from '../utils/fileValidation';
import { parsePageRanges } from '../utils/pageRanges';
import {
  bundleSplitPdfsAsZip,
  getPdfPageCount,
  splitPdfByRanges,
  type SplitPdfOutput,
} from '../utils/pdfProcessing';

const PDF_ACCEPT = {
  'application/pdf': ['.pdf'],
};

export function PdfSplitterTool() {
  const { consumePendingFile } = usePendingFile();
  const { showToast } = useToast();

  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [rangeInput, setRangeInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputs, setOutputs] = useState<SplitPdfOutput[]>([]);

  const handleLoadFile = useCallback(
    async (incoming: File) => {
      const check = validatePdfFile(incoming, MAX_PDF_SIZE_BYTES);
      if (!check.valid) {
        setError(check.error ?? 'Invalid PDF file.');
        showToast(check.error ?? 'Invalid PDF file.', 'error');
        return;
      }

      setError(null);
      setOutputs([]);
      try {
        const count = await getPdfPageCount(incoming);
        setFile(incoming);
        setPageCount(count);
        setRangeInput(count > 1 ? `1, 2-${count}` : '1');
        showToast(`Loaded ${incoming.name} (${count} page${count === 1 ? '' : 's'}).`, 'success');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to read PDF.';
        setError(msg);
        showToast(msg, 'error');
      }
    },
    [showToast]
  );

  useEffect(() => {
    const incoming = consumePendingFile('pdf-splitter');
    if (incoming) void handleLoadFile(incoming);
  }, [consumePendingFile, handleLoadFile]);

  const handleSplit = async () => {
    if (!file || pageCount < 1) return;

    const parsed = parsePageRanges(rangeInput, pageCount);
    if (parsed.error) {
      setError(parsed.error);
      return;
    }

    setIsProcessing(true);
    setError(null);
    setOutputs([]);
    try {
      const base = sanitizeFilename(file.name, 'document');
      const results = await splitPdfByRanges(file, parsed.ranges, base);
      setOutputs(results);
      showToast(`Created ${results.length} separate PDF file${results.length === 1 ? '' : 's'}.`, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to split PDF.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSplitEveryPage = () => {
    if (pageCount < 1) return;
    const list = Array.from({ length: pageCount }, (_, i) => String(i + 1)).join(', ');
    setRangeInput(list);
  };

  const handleDownloadAllZip = async () => {
    if (outputs.length === 0 || !file) return;
    setIsZipping(true);
    try {
      const zipBlob = await bundleSplitPdfsAsZip(outputs);
      const filename = `${sanitizeFilename(file.name, 'document')}-split.zip`;
      triggerDownload(zipBlob, filename);
      showToast(`Downloaded ${filename}`, 'success');
    } catch {
      showToast('Could not create ZIP archive.', 'error');
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
          <FileDropzone
            accept={PDF_ACCEPT}
            maxSize={MAX_PDF_SIZE_BYTES}
            title="Upload PDF to split"
            subtitle="Inspect total pages and extract custom ranges into separate PDFs"
            formatsHint="PDF only · Max 50 MB · Processed locally in your browser"
            onFilesAccepted={(files) => void handleLoadFile(files[0])}
            onValidationError={(msg) => setError(msg)}
          />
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
                    {pageCount} page{pageCount === 1 ? '' : 's'} · {formatBytes(file.size)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setPageCount(0);
                  setOutputs([]);
                  setRangeInput('');
                  setError(null);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5EAF0] px-2.5 py-1.5 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#FAFBFC] hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="split-ranges" className="text-xs font-semibold text-[#142B4A]">
                  Page ranges
                </label>
                {pageCount > 1 && pageCount <= 40 && (
                  <button
                    type="button"
                    onClick={handleSplitEveryPage}
                    className="text-xs font-medium text-[#2864DC] hover:text-[#1F53BD]"
                  >
                    Split every page
                  </button>
                )}
              </div>
              <input
                id="split-ranges"
                type="text"
                value={rangeInput}
                onChange={(e) => setRangeInput(e.target.value)}
                placeholder="Example: 1-2, 3, 4-5"
                className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3 py-2 font-mono text-sm text-[#142B4A] focus:border-[#2864DC] focus:outline-none"
              />
              <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                Separate each output file with a comma. Valid pages: 1 to {pageCount}. Example:{' '}
                <code className="font-mono text-[#202938]">1-2, 3</code> creates two separate PDFs.
              </p>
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
              onClick={() => void handleSplit()}
              disabled={isProcessing}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33] disabled:opacity-60"
            >
              {isProcessing && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {isProcessing ? 'Splitting PDF...' : 'Split PDF'}
            </button>
          </div>

          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-7">
            {outputs.length === 0 ? (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5EAF0] bg-[#FAFBFC] text-[#64748B]">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-semibold text-[#142B4A]">Split results appear here</p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#64748B]">
                  Enter your desired page ranges and click “Split PDF” to download files individually or as a ZIP archive.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex flex-col gap-3 border-b border-[#E5EAF0] pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="font-display text-base font-semibold text-[#142B4A]">
                    Output files ({outputs.length})
                  </h2>
                  {outputs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => void handleDownloadAllZip()}
                      disabled={isZipping}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2864DC] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1F53BD] disabled:opacity-60"
                    >
                      {isZipping ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      Download all (ZIP)
                    </button>
                  )}
                </div>

                <ul className="divide-y divide-[#E5EAF0]">
                  {outputs.map((out) => (
                    <li
                      key={out.filename}
                      className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#142B4A]">{out.filename}</p>
                        <p className="font-mono text-xs text-[#64748B] tabular-nums">
                          {out.pageCount} page{out.pageCount === 1 ? '' : 's'} ·{' '}
                          {formatBytes(out.blob.size)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          triggerDownload(out.blob, out.filename);
                          showToast(`Downloaded ${out.filename}`, 'success');
                        }}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#142B4A] transition-colors hover:border-[#142B4A] hover:bg-[#FAFBFC]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
