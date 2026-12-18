export const MAX_IMAGE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB
export const MAX_PDF_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB

export const ACCEPTED_IMAGE_MIME = ['image/jpeg', 'image/png', 'image/webp'];
export const ACCEPTED_IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.webp'];

export const ACCEPTED_PDF_MIME = ['application/pdf'];
export const ACCEPTED_PDF_EXT = ['.pdf'];

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function getExtension(filename: string): string {
  const idx = filename.lastIndexOf('.');
  return idx >= 0 ? filename.slice(idx).toLowerCase() : '';
}

export function sanitizeFilename(name: string, fallback = 'document'): string {
  const withoutExt = name.replace(/\.[^/.]+$/, '');
  const cleaned = withoutExt
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  return cleaned || fallback;
}

export function validateImageFile(file: File, maxBytes = MAX_IMAGE_SIZE_BYTES): ValidationResult {
  const ext = getExtension(file.name);
  const validExt = ACCEPTED_IMAGE_EXT.includes(ext);
  const validMime = ACCEPTED_IMAGE_MIME.includes(file.type);

  if (!validExt || (file.type && !validMime)) {
    return {
      valid: false,
      error: 'Unsupported format. Please upload a JPG, JPEG, PNG, or WebP image.',
    };
  }
  if (file.size === 0) {
    return {
      valid: false,
      error: 'The selected file is empty or unreadable.',
    };
  }
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `File size exceeds the ${formatBytes(maxBytes)} limit. Please choose a smaller image.`,
    };
  }
  return { valid: true };
}

export function validatePdfFile(file: File, maxBytes = MAX_PDF_SIZE_BYTES): ValidationResult {
  const ext = getExtension(file.name);
  const validExt = ACCEPTED_PDF_EXT.includes(ext);
  const validMime = !file.type || ACCEPTED_PDF_MIME.includes(file.type);

  if (!validExt || !validMime) {
    return {
      valid: false,
      error: 'Unsupported format. Please upload a valid PDF (.pdf) document.',
    };
  }
  if (file.size === 0) {
    return {
      valid: false,
      error: 'The selected PDF file is empty or unreadable.',
    };
  }
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `File size exceeds the ${formatBytes(maxBytes)} limit. Please select a smaller PDF.`,
    };
  }
  return { valid: true };
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(i === 0 ? 0 : dm))} ${sizes[i]}`;
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function mimeToExtension(mime: string): string {
  switch (mime) {
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'image/jpeg':
    default:
      return 'jpg';
  }
}

export function calcReductionPercent(originalBytes: number, processedBytes: number): number {
  if (originalBytes <= 0) return 0;
  return Math.round(((originalBytes - processedBytes) / originalBytes) * 100);
}
