import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Download,
  GripVertical,
  Loader2,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FileDropzone } from '../components/FileDropzone';
import { usePendingFile } from '../components/PendingFileContext';
import { useToast } from '../components/ToastContext';
import {
  MAX_IMAGE_SIZE_BYTES,
  formatBytes,
  triggerDownload,
  validateImageFile,
} from '../utils/fileValidation';
import {
  imagesToPdf,
  type PdfMarginPreset,
  type PdfOrientation,
  type PdfPagePreset,
} from '../utils/pdfProcessing';

const IMAGE_ACCEPT = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
};

interface QueuedImage {
  id: string;
  file: File;
  previewUrl: string;
}

export function ImageToPdfTool() {
  const { consumePendingFile } = usePendingFile();
  const { showToast } = useToast();

  const [items, setItems] = useState<QueuedImage[]>([]);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [pageSize, setPageSize] = useState<PdfPagePreset>('a4');
  const [orientation, setOrientation] = useState<PdfOrientation>('auto');
  const [margin, setMargin] = useState<PdfMarginPreset>('small');

  const [isBuilding, setIsBuilding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<{ blob: Blob; pageCount: number } | null>(null);

  // Track created object URLs so reordering/adding never revokes active thumbnails
  const activeUrlsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const urlSet = activeUrlsRef.current;
    return () => {
      urlSet.forEach((url) => URL.revokeObjectURL(url));
      urlSet.clear();
    };
  }, []);

  const addImages = useCallback(
    (files: File[]) => {
      setError(null);
      setOutput(null);

      const additions: QueuedImage[] = [];
      for (const file of files) {
        const check = validateImageFile(file, MAX_IMAGE_SIZE_BYTES);
        if (!check.valid) {
          setError(`${file.name}: ${check.error}`);
          showToast(`${file.name}: ${check.error}`, 'error');
          continue;
        }
        const previewUrl = URL.createObjectURL(file);
        activeUrlsRef.current.add(previewUrl);
        additions.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          previewUrl,
        });
      }

      if (additions.length > 0) {
        setItems((prev) => [...prev, ...additions]);
        showToast(`Added ${additions.length} image${additions.length === 1 ? '' : 's'}.`, 'success');
      }
    },
    [showToast]
  );

  useEffect(() => {
    const incoming = consumePendingFile('image-to-pdf');
    if (incoming) addImages([incoming]);
  }, [consumePendingFile, addImages]);

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
    setOutput(null);
    setItems((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(fromIndex, 1);
      copy.splice(toIndex, 0, moved);
      return copy;
    });
  };

  const removeItem = (id: string) => {
    setOutput(null);
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
        activeUrlsRef.current.delete(target.previewUrl);
      }
      return prev.filter((i) => i.id !== id);
    });
  };

  const clearAll = () => {
    items.forEach((item) => {
      URL.revokeObjectURL(item.previewUrl);
      activeUrlsRef.current.delete(item.previewUrl);
    });
    setItems([]);
    setOutput(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (items.length === 0) return;
    setIsBuilding(true);
    setError(null);
    try {
      const res = await imagesToPdf(
        items.map((i) => i.file),
        { pageSize, orientation, margin }
      );
      setOutput(res);
      showToast(`Generated ${res.pageCount}-page PDF.`, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to generate PDF.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setIsBuilding(false);
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const filename = 'formready-images.pdf';
    triggerDownload(output.blob, filename);
    showToast(`Downloaded ${filename}`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
        <FileDropzone
          accept={IMAGE_ACCEPT}
          multiple
          compact={items.length > 0}
          maxSize={MAX_IMAGE_SIZE_BYTES}
          title={items.length > 0 ? 'Add more images' : 'Upload images to convert to PDF'}
          subtitle="Select one or more JPG, PNG, or WebP files and drag to order pages"
          formatsHint="JPG, JPEG, PNG, or WebP · Max 15 MB per image · Processed locally"
          onFilesAccepted={(files) => addImages(files)}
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
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-8">
            <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-4">
              <div>
                <h2 className="font-display text-base font-semibold text-[#202938]">
                  Page order ({items.length})
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Drag and drop rows or use arrows to reorder pages.
                </p>
              </div>
              <button
                type="button"
                onClick={clearAll}
                className="rounded-xl border border-[#E5EAF0] px-3 py-1.5 text-xs font-medium text-[#64748B] hover:bg-[#FAFBFC] hover:text-red-700"
              >
                Reset
              </button>
            </div>

            <ul className="mt-2 divide-y divide-[#E5EAF0]">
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
                    if (dragIndex !== null) moveItem(dragIndex, idx);
                    setDragIndex(null);
                    setDragOverIndex(null);
                  }}
                  onDragEnd={() => {
                    setDragIndex(null);
                    setDragOverIndex(null);
                  }}
                  className={`flex items-center justify-between gap-3 rounded-lg px-2 py-3 transition-colors ${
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
                    <span className="w-5 shrink-0 font-mono text-xs text-[#64748B] tabular-nums">
                      {idx + 1}.
                    </span>
                    <img
                      src={item.previewUrl}
                      alt={`Thumbnail for ${item.file.name}`}
                      className="h-12 w-12 shrink-0 rounded-lg border border-[#E5EAF0] bg-[#FAFBFC] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#202938]">{item.file.name}</p>
                      <p className="font-mono text-xs text-[#64748B] tabular-nums">
                        {formatBytes(item.file.size)}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, idx - 1)}
                      disabled={idx === 0}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF0] text-[#64748B] hover:bg-[#FAFBFC] disabled:opacity-35"
                      aria-label={`Move ${item.file.name} up`}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, idx + 1)}
                      disabled={idx === items.length - 1}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF0] text-[#64748B] hover:bg-[#FAFBFC] disabled:opacity-35"
                      aria-label={`Move ${item.file.name} down`}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF0] text-[#64748B] hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                      aria-label={`Remove ${item.file.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6 lg:col-span-4">
            <h2 className="font-display text-base font-semibold text-[#202938]">PDF settings</h2>

            <div>
              <label htmlFor="i2p-size" className="block text-xs font-medium text-[#202938]">
                Page size
              </label>
              <select
                id="i2p-size"
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value as PdfPagePreset)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#2864DC] focus:outline-none"
              >
                <option value="a4">A4 (210 × 297 mm)</option>
                <option value="letter">US Letter (8.5 × 11 in)</option>
                <option value="fit">Fit page to each image</option>
              </select>
            </div>

            {pageSize !== 'fit' && (
              <div>
                <label htmlFor="i2p-orient" className="block text-xs font-medium text-[#202938]">
                  Orientation
                </label>
                <select
                  id="i2p-orient"
                  value={orientation}
                  onChange={(e) => setOrientation(e.target.value as PdfOrientation)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#2864DC] focus:outline-none"
                >
                  <option value="auto">Auto (match image aspect)</option>
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                </select>
              </div>
            )}

            <div>
              <label htmlFor="i2p-margin" className="block text-xs font-medium text-[#202938]">
                Page margin
              </label>
              <select
                id="i2p-margin"
                value={margin}
                onChange={(e) => setMargin(e.target.value as PdfMarginPreset)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#2864DC] focus:outline-none"
              >
                <option value="none">No margin</option>
                <option value="small">Small margin</option>
                <option value="medium">Medium margin</option>
              </select>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => void handleGenerate()}
                disabled={isBuilding}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1C3A63] disabled:opacity-60"
              >
                {isBuilding && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {isBuilding ? 'Generating PDF...' : 'Create PDF'}
              </button>

              {output && (
                <button
                  type="button"
                  onClick={handleDownload}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F53BD]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF ({formatBytes(output.blob.size)})
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
