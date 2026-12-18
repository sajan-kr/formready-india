import imageCompression from 'browser-image-compression';

export interface ImageMetadata {
  width: number;
  height: number;
  mimeType: string;
  size: number;
}

export interface ResizeOptions {
  width: number;
  height: number;
  outputFormat: 'image/jpeg' | 'image/png' | 'image/webp';
  quality: number; // 0.1 - 1.0
  backgroundColor?: string;
}

export interface SignatureOptions {
  width: number;
  height: number;
  removeWhiteBg: boolean;
  threshold: number; // 140 - 250
  enhanceContrast: boolean;
  transparentBg: boolean;
  outputFormat: 'image/jpeg' | 'image/png' | 'image/webp';
  quality: number; // 0.1 - 1.0
}

export async function loadImageElement(file: File): Promise<HTMLImageElement> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });

  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error('This file appears to be corrupted or is not a valid image.'));
    img.src = dataUrl;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not encode processed image. Please try another format.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      mimeType === 'image/png' ? undefined : Math.max(0.1, Math.min(1, quality))
    );
  });
}

export async function resizeImage(file: File, options: ResizeOptions): Promise<{
  blob: Blob;
  url: string;
  width: number;
  height: number;
}> {
  const img = await loadImageElement(file);
  const targetW = Math.max(10, Math.min(6000, Math.round(options.width)));
  const targetH = Math.max(10, Math.min(6000, Math.round(options.height)));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Your browser does not support canvas image processing.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Fill white background for JPEG (no transparency support) or if requested
  if (options.outputFormat === 'image/jpeg' || options.backgroundColor) {
    ctx.fillStyle = options.backgroundColor || '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);
  }

  ctx.drawImage(img, 0, 0, targetW, targetH);

  const blob = await canvasToBlob(canvas, options.outputFormat, options.quality);
  return {
    blob,
    url: URL.createObjectURL(blob),
    width: targetW,
    height: targetH,
  };
}

export async function processSignature(file: File, options: SignatureOptions): Promise<{
  blob: Blob;
  url: string;
  width: number;
  height: number;
}> {
  const img = await loadImageElement(file);
  const targetW = Math.max(20, Math.min(4000, Math.round(options.width)));
  const targetH = Math.max(15, Math.min(4000, Math.round(options.height)));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Your browser does not support canvas image processing.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Start with white fill so transparent PNG signatures convert cleanly
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  if (options.removeWhiteBg || options.enhanceContrast) {
    const imageData = ctx.getImageData(0, 0, targetW, targetH);
    const data = imageData.data;
    const threshold = Math.max(100, Math.min(254, options.threshold));
    const useTransparency =
      options.transparentBg && options.outputFormat !== 'image/jpeg' && options.removeWhiteBg;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      // Perceptual luminance
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      if (options.removeWhiteBg && lum >= threshold) {
        if (useTransparency) {
          data[i + 3] = 0;
        } else {
          data[i] = 255;
          data[i + 1] = 255;
          data[i + 2] = 255;
          data[i + 3] = 255;
        }
      } else if (options.enhanceContrast && lum < threshold) {
        // Darken ink strokes gently so scanned signatures stay legible after compression
        const factor = Math.max(0.25, lum / threshold);
        data[i] = Math.round(r * factor * 0.85);
        data[i + 1] = Math.round(g * factor * 0.85);
        data[i + 2] = Math.round(b * factor * 0.85);
      }
    }

    ctx.putImageData(imageData, 0, 0);
  }

  const format =
    options.transparentBg && options.removeWhiteBg && options.outputFormat === 'image/jpeg'
      ? 'image/png'
      : options.outputFormat;

  const blob = await canvasToBlob(canvas, format, options.quality);
  return {
    blob,
    url: URL.createObjectURL(blob),
    width: targetW,
    height: targetH,
  };
}

export interface CompressImageOptions {
  quality: number; // 0.1 - 1.0
  maxWidthOrHeight?: number;
  outputFormat?: 'image/jpeg' | 'image/png' | 'image/webp' | 'original';
}

export async function compressImageFile(
  file: File,
  options: CompressImageOptions
): Promise<{
  blob: Blob;
  url: string;
  width: number;
  height: number;
  mimeType: string;
}> {
  const mimeType =
    !options.outputFormat || options.outputFormat === 'original'
      ? file.type || 'image/jpeg'
      : options.outputFormat;

  // For PNG format, browser-image-compression may keep PNG lossless unless converted;
  // we still run it with user settings and honestly report exact output bytes.
  const compressed = await imageCompression(file, {
    maxSizeMB: Math.max(0.05, (file.size / (1024 * 1024)) * Math.max(0.15, options.quality)),
    maxWidthOrHeight: options.maxWidthOrHeight || undefined,
    initialQuality: Math.max(0.1, Math.min(1, options.quality)),
    fileType: mimeType,
    useWebWorker: false,
    alwaysKeepResolution: !options.maxWidthOrHeight,
  });

  // Measure final dimensions
  const measured = await new Promise<{ width: number; height: number }>((resolve, reject) => {
    const url = URL.createObjectURL(compressed);
    const img = new Image();
    img.onload = () => {
      const dims = { width: img.naturalWidth, height: img.naturalHeight };
      URL.revokeObjectURL(url);
      resolve(dims);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read compressed image output.'));
    };
    img.src = url;
  });

  return {
    blob: compressed,
    url: URL.createObjectURL(compressed),
    width: measured.width,
    height: measured.height,
    mimeType: compressed.type || mimeType,
  };
}

export interface ConvertImageOptions {
  outputFormat: 'image/jpeg' | 'image/png' | 'image/webp';
  quality: number; // 0.1 - 1.0
  backgroundColor?: string;
}

export async function convertImageFormat(
  file: File,
  options: ConvertImageOptions
): Promise<{
  blob: Blob;
  url: string;
  width: number;
  height: number;
  mimeType: string;
}> {
  const img = await loadImageElement(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Your browser does not support canvas image conversion.');
  }

  if (options.outputFormat === 'image/jpeg' || (options.backgroundColor && options.backgroundColor !== 'transparent')) {
    ctx.fillStyle = options.backgroundColor || '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.drawImage(img, 0, 0);
  const blob = await canvasToBlob(canvas, options.outputFormat, options.quality);

  return {
    blob,
    url: URL.createObjectURL(blob),
    width: img.naturalWidth,
    height: img.naturalHeight,
    mimeType: options.outputFormat,
  };
}
