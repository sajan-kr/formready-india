import JSZip from 'jszip';
import { PDFDocument } from 'pdf-lib';
import type { ParsedRange } from './pageRanges';

export type PdfCompressionLevel = 'balanced' | 'strong' | 'structure';

export interface PdfCompressResult {
  blob: Blob;
  originalBytes: number;
  processedBytes: number;
  pageCount: number;
  wasReduced: boolean;
  note: string;
}

export async function getPdfPageCount(file: File): Promise<number> {
  const bytes = await file.arrayBuffer();
  try {
    const doc = await PDFDocument.load(bytes, { ignoreEncryption: false });
    return doc.getPageCount();
  } catch (err) {
    const message = err instanceof Error ? err.message : '';
    if (/encrypt/i.test(message)) {
      throw new Error('This PDF is password-protected. Please unlock it before uploading.');
    }
    throw new Error('Could not read this PDF. The file may be corrupted or unsupported.');
  }
}

/**
 * Rebuilds a PDF using pdf-lib with object stream optimization and optional metadata stripping.
 * Important: Pure browser pdf-lib compression optimizes internal PDF structure and strips redundant
 * metadata/unused objects; it does not re-encode embedded raster images inside scanned PDFs.
 * We explicitly report whether byte size decreased instead of claiming artificial savings.
 */
export async function compressPdf(
  file: File,
  level: PdfCompressionLevel
): Promise<PdfCompressResult> {
  const rawBytes = await file.arrayBuffer();
  const originalBytes = file.size;

  let srcDoc: PDFDocument;
  try {
    srcDoc = await PDFDocument.load(rawBytes, { ignoreEncryption: false });
  } catch (err) {
    const message = err instanceof Error ? err.message : '';
    if (/encrypt/i.test(message)) {
      throw new Error('This PDF is password-protected and cannot be compressed in the browser.');
    }
    throw new Error('Unable to parse this PDF file. Please check that it is not corrupted.');
  }

  const pageCount = srcDoc.getPageCount();
  let outputBytes: Uint8Array;

  if (level === 'structure') {
    // Re-save source document with compressed object streams
    outputBytes = await srcDoc.save({
      useObjectStreams: true,
      addDefaultPage: false,
      objectsPerTick: 50,
    });
  } else {
    // Rebuild cleanly into a fresh PDFDocument so unreferenced objects and bloated metadata are dropped
    const cleanDoc = await PDFDocument.create();
    const indices = srcDoc.getPageIndices();
    const copiedPages = await cleanDoc.copyPages(srcDoc, indices);
    copiedPages.forEach((page) => cleanDoc.addPage(page));

    if (level === 'strong') {
      cleanDoc.setTitle('');
      cleanDoc.setAuthor('');
      cleanDoc.setSubject('');
      cleanDoc.setKeywords([]);
      cleanDoc.setProducer('');
      cleanDoc.setCreator('');
    } else {
      const title = srcDoc.getTitle();
      if (title) cleanDoc.setTitle(title);
    }

    outputBytes = await cleanDoc.save({
      useObjectStreams: true,
      addDefaultPage: false,
      objectsPerTick: level === 'strong' ? 100 : 50,
    });
  }

  const processedBlob = new Blob([new Uint8Array(outputBytes)], { type: 'application/pdf' });
  const processedBytes = processedBlob.size;
  const wasReduced = processedBytes < originalBytes;

  let note: string;
  if (wasReduced) {
    const savedPct = (((originalBytes - processedBytes) / originalBytes) * 100).toFixed(1);
    note = `Reduced file size by ${savedPct}% using lossless PDF structure optimization and object stream compression.`;
  } else {
    note =
      'This PDF is already tightly optimized or consists mostly of compressed scanned images. Browser-side lossless optimization cannot shrink embedded photos further without lowering scan resolution before converting to PDF.';
  }

  return {
    blob: processedBlob,
    originalBytes,
    processedBytes,
    pageCount,
    wasReduced,
    note,
  };
}

export async function mergePdfs(files: File[]): Promise<{
  blob: Blob;
  totalPages: number;
}> {
  if (files.length < 2) {
    throw new Error('Please add at least two PDF files to merge.');
  }

  const merged = await PDFDocument.create();
  let totalPages = 0;

  for (const file of files) {
    const bytes = await file.arrayBuffer();
    let doc: PDFDocument;
    try {
      doc = await PDFDocument.load(bytes, { ignoreEncryption: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      if (/encrypt/i.test(message)) {
        throw new Error(`"${file.name}" is password-protected. Please remove the password first.`);
      }
      throw new Error(`"${file.name}" could not be read. It may be corrupted or not a valid PDF.`);
    }

    const copiedPages = await merged.copyPages(doc, doc.getPageIndices());
    copiedPages.forEach((p) => merged.addPage(p));
    totalPages += copiedPages.length;
  }

  const outBytes = await merged.save({ useObjectStreams: true });
  return {
    blob: new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' }),
    totalPages,
  };
}

export interface SplitPdfOutput {
  label: string;
  filename: string;
  pageCount: number;
  blob: Blob;
}

export async function splitPdfByRanges(
  file: File,
  ranges: ParsedRange[],
  baseFilename: string
): Promise<SplitPdfOutput[]> {
  const bytes = await file.arrayBuffer();
  let srcDoc: PDFDocument;
  try {
    srcDoc = await PDFDocument.load(bytes, { ignoreEncryption: false });
  } catch (err) {
    const message = err instanceof Error ? err.message : '';
    if (/encrypt/i.test(message)) {
      throw new Error('This PDF is password-protected and cannot be split in the browser.');
    }
    throw new Error('Could not read this PDF. It may be corrupted or unsupported.');
  }

  const results: SplitPdfOutput[] = [];

  for (const range of ranges) {
    const outDoc = await PDFDocument.create();
    const zeroBasedIndices = range.pages.map((p) => p - 1);
    const copied = await outDoc.copyPages(srcDoc, zeroBasedIndices);
    copied.forEach((page) => outDoc.addPage(page));

    const outBytes = await outDoc.save({ useObjectStreams: true });
    results.push({
      label: range.label.replace(/-/g, ' '),
      filename: `${baseFilename}-${range.label}.pdf`,
      pageCount: copied.length,
      blob: new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' }),
    });
  }

  return results;
}

export async function bundleSplitPdfsAsZip(outputs: SplitPdfOutput[]): Promise<Blob> {
  const zip = new JSZip();
  for (const output of outputs) {
    zip.file(output.filename, output.blob);
  }
  return zip.generateAsync({ type: 'blob' });
}

export type PdfPagePreset = 'a4' | 'letter' | 'fit';
export type PdfOrientation = 'auto' | 'portrait' | 'landscape';
export type PdfMarginPreset = 'none' | 'small' | 'medium';

export interface ImagesToPdfOptions {
  pageSize: PdfPagePreset;
  orientation: PdfOrientation;
  margin: PdfMarginPreset;
}

const PAGE_DIMS_PT: Record<'a4' | 'letter', [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

const MARGIN_PT: Record<PdfMarginPreset, number> = {
  none: 0,
  small: 20,
  medium: 40,
};

async function fileToEmbeddableBytes(
  file: File
): Promise<{ bytes: ArrayBuffer; format: 'jpg' | 'png'; width: number; height: number }> {
  const isJpeg = file.type === 'image/jpeg' || /\.jpe?g$/i.test(file.name);
  const isPng = file.type === 'image/png' || /\.png$/i.test(file.name);

  if (isJpeg || isPng) {
    const objectUrl = URL.createObjectURL(file);
    try {
      const dims = await new Promise<{ width: number; height: number }>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = () => reject(new Error(`Could not decode image "${file.name}".`));
        img.src = objectUrl;
      });
      return {
        bytes: await file.arrayBuffer(),
        format: isJpeg ? 'jpg' : 'png',
        width: dims.width,
        height: dims.height,
      };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  // Convert WebP (or other browser-supported image) to PNG via Canvas so pdf-lib can embed it
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Could not decode image "${file.name}".`));
      el.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas is unavailable in this browser.');
    ctx.drawImage(img, 0, 0);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Failed to convert WebP image.'))), 'image/png');
    });

    return {
      bytes: await pngBlob.arrayBuffer(),
      format: 'png',
      width: img.naturalWidth,
      height: img.naturalHeight,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function imagesToPdf(
  files: File[],
  options: ImagesToPdfOptions
): Promise<{ blob: Blob; pageCount: number }> {
  if (files.length === 0) {
    throw new Error('Please add at least one image to convert.');
  }

  const pdfDoc = await PDFDocument.create();
  const marginPt = MARGIN_PT[options.margin];

  for (const file of files) {
    const prepared = await fileToEmbeddableBytes(file);
    const embedded =
      prepared.format === 'jpg'
        ? await pdfDoc.embedJpg(prepared.bytes)
        : await pdfDoc.embedPng(prepared.bytes);

    let pageW: number;
    let pageH: number;

    if (options.pageSize === 'fit') {
      // Scale pixels down cleanly to sensible PDF points (72 dpi baseline)
      pageW = prepared.width + marginPt * 2;
      pageH = prepared.height + marginPt * 2;
    } else {
      const [baseW, baseH] = PAGE_DIMS_PT[options.pageSize];
      const useLandscape =
        options.orientation === 'landscape' ||
        (options.orientation === 'auto' && prepared.width > prepared.height);
      pageW = useLandscape ? baseH : baseW;
      pageH = useLandscape ? baseW : baseH;
    }

    const page = pdfDoc.addPage([pageW, pageH]);
    const availW = Math.max(10, pageW - marginPt * 2);
    const availH = Math.max(10, pageH - marginPt * 2);

    const scale = Math.min(availW / prepared.width, availH / prepared.height);
    const drawW = prepared.width * scale;
    const drawH = prepared.height * scale;
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;

    page.drawImage(embedded, { x, y, width: drawW, height: drawH });
  }

  const pdfBytes = await pdfDoc.save({ useObjectStreams: true });
  return {
    blob: new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }),
    pageCount: pdfDoc.getPageCount(),
  };
}
