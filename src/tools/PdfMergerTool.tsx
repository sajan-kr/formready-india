import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Download,
  FileText,
  GripVertical,
  Loader2,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { FileDropzone } from '../components/FileDropzone';
import { usePendingFile } from '../components/PendingFileContext';
import { useToast } from '../components/ToastContext';
import {
  MAX_PDF_SIZE_BYTES,
  formatBytes,
  triggerDownload,
  validatePdfFile,
} from '../utils/fileValidation';
import { getPdfPageCount, mergePdfs } from '../utils/pdfProcessing';

const PDF_ACCEPT = {
  'application/pdf': ['.pdf'],
};

interface QueuedPdf {
  id: string;
  file: File;
  pageCount: number | null;
}

export function PdfMergerTool() {
  const { consumePendingFile } = usePendingFile();
  const { showToast } = useToast();

  const [items, setItems] = useState<QueuedPdf[]>([]);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [isMerging, setIsMerging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mergedOutput, setMergedOutput] = useState<{ blob: Blob; totalPages: number } | null>(null);

  const addFiles = useCallback(
    async (files: File[]) => {
      setError(null);
      setMergedOutput(null);

      const additions: QueuedPdf[] = [];
      for (const file of files) {
        const check = validatePdfFile(file, MAX_PDF_SIZE_BYTES);
        if (!check.valid) {
          setError(`${file.name}: ${check.error}`);
          showToast(`${file.name}: ${check.error}`, 'error');
          continue;
        }
        try {
          const pageCount = await getPdfPageCount(file);
          additions.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            file,
            pageCount,
          });
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'Unable to read PDF.';
          setError(`${file.name}: ${msg}`);
          showToast(`${file.name}: ${msg}`, 'error');
        }
      }

      if (additions.length > 0) {
        setItems((prev) => [...prev, ...additions]);
        showToast(`Added ${additions.length} PDF file${additions.length === 1 ? '' : 's'}.`, 'success');
      }
    },
    [showToast]
  );

  useEffect(() => {
    const incoming = consumePendingFile('pdf-merger');
    if (incoming) void addFiles([incoming]);
  }, [consumePendingFile, addFiles]);

  const reorderItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
    setMergedOutput(null);
    setItems((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(fromIndex, 1);
      copy.splice(toIndex, 0, moved);
      return copy;
    });
  };

  const removeItem = (id: string) => {
    setMergedOutput(null);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMerge = async () => {
    if (items.length < 2) {
      setError('Please add at least two PDF files to merge.');
      return;
    }

    setIsMerging(true);
    setError(null);
    try {
      const res = await mergePdfs(items.map((item) => item.file));
      setMergedOutput(res);
      showToast(`Merged ${items.length} PDFs into ${res.totalPages} pages.`, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to merge PDFs.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setIsMerging(false);
    }
  };

  const handleDownload = () => {
    if (!mergedOutput) return;
    const filename = 'formready-merged-documents.pdf';
    triggerDownload(mergedOutput.blob, filename);
    showToast(`Downloaded ${filename}`, 'success');
  };

  const totalPagesQueued = items.reduce((sum, item) => sum + (item.pageCount ?? 0), 0);
  const totalBytesQueued = items.reduce((sum, item) => sum + item.file.size, 0);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
        <FileDropzone
          accept={PDF_ACCEPT}
          multiple
          compact={items.length > 0}
          maxSize={MAX_PDF_SIZE_BYTES}
          title={items.length > 0 ? 'Add more PDF files' : 'Upload PDF files to merge'}
          subtitle="Select two or more PDFs and drag rows to arrange the exact order"
          formatsHint="PDF only · Up to 50 MB each · Processed locally"
          onFilesAccepted={(files) => void addFiles(files)}
          onValidationError={(msg) => setError(msg)}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {items.length > 0 && (
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
          <div className="flex flex-col gap-3 border-b border-[#E5EAF0] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-[#202938]">
                Document queue ({items.length})
              </h2>
              <p className="mt-0.5 font-mono text-xs text-[#64748B] tabular-nums">
                {totalPagesQueued} total pages · {formatBytes(totalBytesQueued)} · Drag rows to reorder
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setItems([]);
                setMergedOutput(null);
                setError(null);
              }}
              className="self-start rounded-lg border border-[#E5EAF0] px-3 py-1.5 text-xs font-medium text-[#64748B] hover:bg-[#FAFBFC] hover:text-red-700 sm:self-auto"
            >
              Reset all
            </button>
          </div>

          <ul className="divide-y divide-[#E5EAF0]">
            {items.map((item, idx) => (
              <li
                key={item.id}
                draggable
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (dragOverIndex !== idx) setDragOverIndex(idx);
                }}
                onDragLeave={() => {
                  if (dragOverIndex === idx) setDragOverIndex(null);
                }}
                onDrop={() => {
                  if (dragIndex !== null) reorderItem(dragIndex, idx);
                  setDragIndex(null);
                  setDragOverIndex(null);
                }}
                onDragEnd={() => {
                  setDragIndex(null);
                  setDragOverIndex(null);
                }}
                className={`flex flex-col gap-3 rounded-lg px-2 py-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                  dragIndex === idx
                    ? 'bg-[#EEF4FF]/60 opacity-60'
                    : dragOverIndex === idx && dragIndex !== null
                      ? 'bg-[#EEF4FF] ring-1 ring-inset ring-[#2864DC]'
                      : ''
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <GripVertical
                    className="h-4 w-4 shrink-0 cursor-grab text-slate-400"
                    aria-hidden="true"
                  />
                  <span className="w-6 shrink-0 font-mono text-xs font-medium text-slate-400 tabular-nums">
                    {idx + 1}.
                  </span>
                  <FileText className="h-4 w-4 shrink-0 text-[#142B4A]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#202938]">{item.file.name}</p>
                    <p className="font-mono text-xs text-[#64748B] tabular-nums">
                      {item.pageCount ?? '?'} page{item.pageCount === 1 ? '' : 's'} ·{' '}
                      {formatBytes(item.file.size)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => reorderItem(idx, idx - 1)}
                    disabled={idx === 0}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF0] text-[#64748B] transition-colors hover:bg-[#FAFBFC] disabled:opacity-35"
                    aria-label={`Move ${item.file.name} up`}
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => reorderItem(idx, idx + 1)}
                    disabled={idx === items.length - 1}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF0] text-[#64748B] transition-colors hover:bg-[#FAFBFC] disabled:opacity-35"
                    aria-label={`Move ${item.file.name} down`}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF0] text-[#64748B] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                    aria-label={`Remove ${item.file.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-col gap-3 border-t border-[#E5EAF0] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#64748B]">
              {items.length < 2
                ? 'Add at least one more PDF file to enable merging.'
                : 'Files will be combined from top to bottom.'}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleMerge()}
                disabled={isMerging || items.length < 2}
                className="inline-flex items-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1C3A63] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isMerging && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {isMerging ? 'Merging...' : 'Merge PDFs'}
              </button>

              {mergedOutput && (
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F53BD]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download merged ({formatBytes(mergedOutput.blob.size)})
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
