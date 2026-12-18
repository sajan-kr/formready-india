import type { ToolDefinition } from './types';

/**
 * Admin-friendly tool registry.
 * Organized into Photo Tools, PDF Tools, and Preparation Checklist.
 */
export const TOOLS: ToolDefinition[] = [
  {
    id: 'photo-resizer',
    slug: 'photo-resizer',
    path: '/tools/photo-resizer',
    category: 'image',
    featuredOnHome: true,
    isPublished: true,
    name: {
      en: 'Passport Photo Resizer',
      hi: 'पासपोर्ट फोटो रीसाइज़र',
    },
    shortDescription: {
      en: 'Resize passport photographs to exact pixel dimensions, lock aspect ratio, and choose JPG, PNG, or WebP output.',
      hi: 'पासपोर्ट फोटो को सटीक पिक्सेल आकार में बदलें, अनुपात बनाए रखें और JPG, PNG या WebP चुनें।',
    },
    formatsLabel: 'JPG · JPEG · PNG · WebP',
    seoTitle: 'Passport Photo Resizer – FormReady India',
    seoDescription:
      'Resize passport-size photographs to exact pixel width and height, lock aspect ratio, and convert JPG, PNG, or WebP files locally in your browser.',
    introParagraph:
      'Adjust passport-size photograph dimensions directly in your browser without sending personal images to external servers. Set custom pixel width and height, lock proportions to prevent distortion, preview original vs resized output, and download.',
    howToSteps: [
      'Upload a clear passport-size photo in JPG, JPEG, PNG, or WebP format.',
      'Enter the exact width and height stated in your official recruitment notification.',
      'Keep aspect ratio locked to avoid stretching, or unlock if exact dimensions are specified.',
      'Select output format and quality, click Resize photograph, then preview and download.',
    ],
    tips: [
      'Always refer to the latest official recruitment notification for background color, framing, and date-on-photo rules.',
      'Transparent areas are filled with white automatically when exporting as JPG.',
      'Inspect both previews carefully before uploading to any official portal.',
    ],
    relatedToolIds: ['signature-resizer', 'image-compressor', 'image-converter'],
  },
  {
    id: 'signature-resizer',
    slug: 'signature-resizer',
    path: '/tools/signature-resizer',
    category: 'image',
    featuredOnHome: true,
    isPublished: true,
    name: {
      en: 'Signature Resizer',
      hi: 'हस्ताक्षर रीसाइज़र',
    },
    shortDescription: {
      en: 'Resize scanned signatures, adjust paper brightness with optional threshold cleanup, and download compact files.',
      hi: 'स्कैन किए गए हस्ताक्षर का आकार बदलें, बैकग्राउंड ब्राइटनेस साफ करें और छोटा फ़ाइल आकार डाउनलोड करें।',
    },
    formatsLabel: 'JPG · PNG · WebP',
    seoTitle: 'Signature Resizer – FormReady India',
    seoDescription:
      'Resize scanned signatures for online applications, apply optional threshold-based white background cleanup, and preview output locally in your browser.',
    introParagraph:
      'Prepare legible signature images for online application forms. Resize to target dimensions, optionally clean bright white paper backgrounds using a threshold slider, gently sharpen ink contrast, and export compact files.',
    howToSteps: [
      'Upload a well-lit scan or photograph of your signature on plain white paper.',
      'Enter the target width and height specified by your application portal.',
      'Optionally turn on white background cleanup and adjust the threshold gently so ink strokes remain intact.',
      'Preview the output closely and download your signature image.',
    ],
    tips: [
      'Threshold-based cleanup works best for dark pen ink on evenly lit plain white paper. It is not designed for heavily shadowed or patterned backgrounds.',
      'Export as JPG with white background if the portal does not allow transparency.',
      'Verify that thin pen curves remain crisp after resizing and compression.',
    ],
    relatedToolIds: ['photo-resizer', 'image-compressor', 'image-converter'],
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    path: '/tools/image-compressor',
    category: 'image',
    featuredOnHome: true,
    isPublished: true,
    name: {
      en: 'Image Compressor',
      hi: 'इमेज कंप्रेसर',
    },
    shortDescription: {
      en: 'Reduce JPG, PNG, and WebP file sizes using quality controls with real before-and-after byte comparisons.',
      hi: 'क्वालिटी कंट्रोल के साथ JPG, PNG और WebP फ़ाइल आकार कम करें और पहले व बाद का आकार देखें।',
    },
    formatsLabel: 'JPG · PNG · WebP',
    seoTitle: 'Image Compressor – FormReady India',
    seoDescription:
      'Compress JPG, PNG, and WebP photographs and scanned documents locally in your browser with quality controls and exact before-and-after savings.',
    introParagraph:
      'Bring oversized photos and scanned sheets under upload caps with adjustable client-side compression. Compare original and compressed sizes accurately, inspect visual sharpness, and download when satisfied.',
    howToSteps: [
      'Upload a JPG, PNG, or WebP image (up to 15 MB).',
      'Adjust the quality slider and optional maximum width or height.',
      'Optionally switch lossless PNG photos to JPG or WebP for stronger reduction.',
      'Click Compress image, review the percentage saved and visual preview, then download.',
    ],
    tips: [
      'Converting photographs from PNG to JPG typically yields a much smaller file.',
      'Avoid compressing certificates so aggressively that seals, dates, or roll numbers blur.',
      'If an image is already tightly compressed, the tool reports honestly when size does not drop.',
    ],
    relatedToolIds: ['photo-resizer', 'image-converter', 'image-to-pdf'],
  },
  {
    id: 'image-converter',
    slug: 'image-converter',
    path: '/tools/image-converter',
    category: 'image',
    featuredOnHome: true,
    isPublished: true,
    name: {
      en: 'Image Format Converter',
      hi: 'इमेज फॉर्मेट कन्वर्टर',
    },
    shortDescription: {
      en: 'Convert images between JPG, PNG, and WebP formats with background fill and quality controls.',
      hi: 'बैकग्राउंड और क्वालिटी विकल्पों के साथ JPG, PNG और WebP के बीच इमेज कन्वर्ट करें।',
    },
    formatsLabel: 'JPG ↔ PNG ↔ WebP',
    seoTitle: 'Image Format Converter (JPG, PNG, WebP) – FormReady India',
    seoDescription:
      'Convert images cleanly between JPG, PNG, and WebP right inside your browser with optional white background fill and live file size comparison.',
    introParagraph:
      'When an application portal rejects a WebP or PNG upload, convert it cleanly into JPG (or switch to PNG/WebP) without leaving your browser. Inspect exact output size and image clarity before saving.',
    howToSteps: [
      'Upload an image in JPG, JPEG, PNG, or WebP format.',
      'Choose your target output format (JPG, PNG, or WebP).',
      'Adjust export quality (for JPG/WebP) and optional background color for transparent images.',
      'Click Convert image, verify the output preview, and download.',
    ],
    tips: [
      'Most Indian government recruitment portals require JPG/JPEG rather than WebP.',
      'Converting a transparent PNG to JPG automatically fills transparent pixels with your chosen background color (white by default).',
    ],
    relatedToolIds: ['photo-resizer', 'image-compressor', 'image-to-pdf'],
  },
  {
    id: 'pdf-compressor',
    slug: 'pdf-compressor',
    path: '/tools/pdf-compressor',
    category: 'pdf',
    featuredOnHome: true,
    isPublished: true,
    name: {
      en: 'PDF Compressor',
      hi: 'PDF कंप्रेसर',
    },
    shortDescription: {
      en: 'Optimize PDF structure and metadata locally with transparent reporting of actual byte savings.',
      hi: 'वास्तविक फ़ाइल आकार तुलना के साथ PDF संरचना को स्थानीय रूप से ऑप्टिमाइज़ करें।',
    },
    formatsLabel: 'PDF',
    seoTitle: 'PDF Compressor – FormReady India',
    seoDescription:
      'Optimize PDF files locally inside your browser using lossless object stream compression and metadata cleanup with honest size reporting.',
    introParagraph:
      'Reduce unnecessary structural overhead inside PDF files directly in your browser. Choose between structure-only optimization, balanced rebuild, or metadata cleanup—and always see honest original vs output sizes.',
    howToSteps: [
      'Upload an unlocked PDF file (up to 50 MB).',
      'Select an optimization level: Structure only, Balanced cleanup, or Strong cleanup.',
      'Click Optimize PDF to process locally.',
      'Inspect the exact byte difference and download the file if it meets your requirement.',
    ],
    tips: [
      'Pure browser-side optimization is lossless and does not lower embedded scanned image resolution.',
      'For scanned photo PDFs that remain large, compress the original images first and combine them with Image to PDF.',
    ],
    relatedToolIds: ['image-to-pdf', 'pdf-merger', 'pdf-splitter'],
  },
  {
    id: 'pdf-merger',
    slug: 'pdf-merger',
    path: '/tools/pdf-merger',
    category: 'pdf',
    featuredOnHome: true,
    isPublished: true,
    name: {
      en: 'PDF Merger',
      hi: 'PDF मर्जर',
    },
    shortDescription: {
      en: 'Upload multiple PDFs, drag and drop to arrange exact order, and merge into a single PDF document.',
      hi: 'कई PDF अपलोड करें, ड्रैग करके क्रम तय करें और एक ही PDF में जोड़ें।',
    },
    formatsLabel: 'Multiple PDFs → 1 PDF',
    seoTitle: 'PDF Merger – FormReady India',
    seoDescription:
      'Merge multiple PDF documents into one ordered file in your browser. Drag and drop to reorder, remove files, and download directly.',
    introParagraph:
      'Combine educational mark sheets, certificates, and supporting documents into a single neatly ordered PDF file without sending private records to a third-party server.',
    howToSteps: [
      'Upload two or more PDF files from your device.',
      'Drag and drop rows (or use Move Up / Move Down buttons) to arrange your preferred sequence.',
      'Remove any extra file before combining.',
      'Click Merge PDFs and download the final combined PDF.',
    ],
    tips: [
      'Unlock password-protected PDFs before adding them to the queue.',
      'Check the total page count after merging to confirm nothing was missed.',
    ],
    relatedToolIds: ['pdf-splitter', 'pdf-compressor', 'image-to-pdf'],
  },
  {
    id: 'pdf-splitter',
    slug: 'pdf-splitter',
    path: '/tools/pdf-splitter',
    category: 'pdf',
    featuredOnHome: true,
    isPublished: true,
    name: {
      en: 'PDF Splitter',
      hi: 'PDF स्प्लिटर',
    },
    shortDescription: {
      en: 'Inspect page counts, extract custom ranges into separate PDFs, and download individually or as ZIP.',
      hi: 'पेज संख्या देखें, कस्टम रेंज से अलग PDF बनाएं और व्यक्तिगत या ZIP में डाउनलोड करें।',
    },
    formatsLabel: 'PDF → Separate PDFs / ZIP',
    seoTitle: 'PDF Splitter – FormReady India',
    seoDescription:
      'Split PDF documents by custom page range directly in your browser. Download separate PDFs or save everything as a single ZIP archive.',
    introParagraph:
      'Break a combined scan into individual certificate PDFs ready for separate application upload fields. Specify comma-separated pages or ranges and save individually or bundled in a ZIP file.',
    howToSteps: [
      'Upload a PDF file to view its exact page count.',
      'Enter pages or ranges separated by commas (for example: 1-2, 3, 4-6).',
      'Click Split PDF to create separate files locally.',
      'Download individual PDFs or click Download all (ZIP).',
    ],
    tips: [
      'Each comma-separated entry creates one separate output PDF.',
      'Range validation prevents typos outside the total page count.',
    ],
    relatedToolIds: ['pdf-merger', 'pdf-compressor', 'image-to-pdf'],
  },
  {
    id: 'image-to-pdf',
    slug: 'image-to-pdf',
    path: '/tools/image-to-pdf',
    category: 'pdf',
    featuredOnHome: true,
    isPublished: true,
    name: {
      en: 'Image to PDF',
      hi: 'इमेज से PDF',
    },
    shortDescription: {
      en: 'Combine multiple JPG, PNG, or WebP images into a clean multi-page PDF with page size and margin options.',
      hi: 'कई JPG, PNG या WebP इमेज को पेज साइज़ और मार्जिन विकल्पों के साथ एक PDF में बदलें।',
    },
    formatsLabel: 'JPG · PNG · WebP → PDF',
    seoTitle: 'Image to PDF Converter – FormReady India',
    seoDescription:
      'Convert multiple JPG, PNG, or WebP images into a single ordered PDF directly in your browser. Choose A4, Letter, or fit-to-image sizing and margins.',
    introParagraph:
      'Turn phone scans or certificate photographs into a clean, properly ordered PDF document right in your browser. Reorder images by dragging, pick A4 or Letter page dimensions, select margins, and generate a ready-to-upload PDF.',
    howToSteps: [
      'Upload one or more JPG, PNG, or WebP images.',
      'Drag and drop items (or use Move buttons) to arrange page order.',
      'Choose page size (A4, Letter, or Fit to image), orientation, and margin.',
      'Click Create PDF and download your generated document.',
    ],
    tips: [
      'If your final PDF feels too large for a portal upload limit, compress the individual images first using the Image Compressor.',
      'Choose "Auto" orientation so portrait certificates and landscape mark sheets both fit naturally.',
    ],
    relatedToolIds: ['image-compressor', 'pdf-compressor', 'pdf-merger'],
  },
  {
    id: 'document-checklist',
    slug: 'document-checklist',
    path: '/tools/document-checklist',
    category: 'checklist',
    featuredOnHome: false,
    isPublished: true,
    name: {
      en: 'Document Checklist',
      hi: 'दस्तावेज़ चेकलिस्ट',
    },
    shortDescription: {
      en: 'Track required application documents locally, print your checklist, and jump straight into matching tools.',
      hi: 'ब्राउज़र में दस्तावेज़ तैयारी ट्रैक करें, चेकलिस्ट प्रिंट करें और संबंधित टूल खोलें।',
    },
    formatsLabel: 'Local Browser Progress · Printable',
    seoTitle: 'Application Document Checklist – FormReady India',
    seoDescription:
      'Interactive printable checklist for Indian government job applications covering photographs, signatures, ID proof, educational certificates, and category documents.',
    introParagraph:
      'Organize every file required before opening an official application portal. Tick off prepared documents, print a clean copy for reference, and add custom notice-specific reminders without entering sensitive ID numbers.',
    howToSteps: [
      'Review the standard document categories required across most government applications.',
      'Use direct links to open the right preparation tool.',
      'Check off completed documents and track completion percentage.',
      'Click Print checklist to save a clean printable sheet or PDF copy.',
    ],
    tips: [
      'Never store Aadhaar numbers, PAN details, or passwords inside any web checklist.',
      'Always double-check notice-specific certificates inside the official recruitment advertisement.',
    ],
    relatedToolIds: ['photo-resizer', 'signature-resizer', 'image-to-pdf'],
  },
];

export function getToolById(id: ToolDefinition['id']): ToolDefinition | undefined {
  return TOOLS.find((t) => t.id === id && t.isPublished);
}

export function getPhotoTools(): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === 'image' && t.isPublished);
}

export function getPdfTools(): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === 'pdf' && t.isPublished);
}
