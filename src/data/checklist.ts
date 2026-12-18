import type { ChecklistItemDef } from './types';

export const DEFAULT_CHECKLIST_ITEMS: ChecklistItemDef[] = [
  {
    id: 'photo',
    group: 'media',
    required: true,
    title: {
      en: 'Passport-size photograph',
      hi: 'पासपोर्ट आकार की फोटो',
    },
    description: {
      en: 'Recent, clear front-facing photo sized and formatted according to your active recruitment notice.',
      hi: 'हाल ही की स्पष्ट फोटो जिसे आधिकारिक अधिसूचना के अनुसार आकार और फॉर्मेट में तैयार किया गया हो।',
    },
    toolLink: '/tools/photo-resizer',
    toolLabel: {
      en: 'Open Photo Resizer',
      hi: 'फोटो रीसाइज़र खोलें',
    },
  },
  {
    id: 'signature',
    group: 'media',
    required: true,
    title: {
      en: 'Scanned signature',
      hi: 'स्कैन किए गए हस्ताक्षर',
    },
    description: {
      en: 'Signed clearly on plain white paper with dark ink. Check whether block/capital letters are disallowed.',
      hi: 'सादे सफेद कागज़ पर गहरे पेन से स्पष्ट हस्ताक्षर। अधिसूचना में निर्देश जांचें।',
    },
    toolLink: '/tools/signature-resizer',
    toolLabel: {
      en: 'Open Signature Resizer',
      hi: 'हस्ताक्षर रीसाइज़र खोलें',
    },
  },
  {
    id: 'identity',
    group: 'identity',
    required: true,
    title: {
      en: 'Aadhaar or other accepted identity document',
      hi: 'आधार या अन्य मान्य पहचान पत्र',
    },
    description: {
      en: 'Keep your original ID handy while filling the form. Do not type or save ID numbers inside this checklist.',
      hi: 'फॉर्म भरते समय अपना मूल पहचान पत्र पास रखें। इस चेकलिस्ट में आईडी नंबर दर्ज न करें।',
    },
    toolLink: '/tools/pdf-compressor',
    toolLabel: {
      en: 'Open PDF Compressor',
      hi: 'PDF कंप्रेसर खोलें',
    },
  },
  {
    id: 'matric-10th',
    group: 'education',
    required: true,
    title: {
      en: 'Class 10 (Matriculation) certificate & mark sheet',
      hi: 'कक्षा 10 (मैट्रिक) प्रमाण पत्र और अंकतालिका',
    },
    description: {
      en: 'Used to confirm date of birth, candidate name, and parents’ names accurately.',
      hi: 'जन्मतिथि, नाम और माता-पिता के नाम की सटीक पुष्टि के लिए।',
    },
    toolLink: '/tools/pdf-merger',
    toolLabel: {
      en: 'Open PDF Merger',
      hi: 'PDF मर्जर खोलें',
    },
  },
  {
    id: 'higher-education',
    group: 'education',
    required: true,
    title: {
      en: 'Higher educational certificates (12th / Diploma / Degree)',
      hi: 'उच्च शैक्षणिक प्रमाण पत्र (12वीं / डिप्लोमा / डिग्री)',
    },
    description: {
      en: 'Prepare relevant mark sheets, passing dates, and percentages required by the post.',
      hi: 'पद के अनुसार आवश्यक अंकतालिकाएं, उत्तीर्ण तिथि और प्रतिशत तैयार रखें।',
    },
    toolLink: '/tools/pdf-splitter',
    toolLabel: {
      en: 'Open PDF Splitter',
      hi: 'PDF स्प्लिटर खोलें',
    },
  },
  {
    id: 'category-cert',
    group: 'category',
    required: false,
    title: {
      en: 'Category certificate (SC / ST / OBC / EWS / PwBD), if applicable',
      hi: 'श्रेणी प्रमाण पत्र (SC / ST / OBC / EWS / PwBD), यदि लागू हो',
    },
    description: {
      en: 'Verify valid format, issuing authority, and crucial date cutoff in the official recruitment notice.',
      hi: 'आधिकारिक अधिसूचना में निर्धारित प्रारूप और वैध तिथि की जांच करें।',
    },
    toolLink: '/tools/pdf-compressor',
    toolLabel: {
      en: 'Open PDF Compressor',
      hi: 'PDF कंप्रेसर खोलें',
    },
  },
  {
    id: 'domicile-state',
    group: 'category',
    required: false,
    title: {
      en: 'Domicile / Residence / Language certificate, if applicable',
      hi: 'निवास / राज्य / भाषा प्रमाण पत्र, यदि लागू हो',
    },
    description: {
      en: 'Often required for state recruitment boards such as HSSC, PSSSB, or PPSC.',
      hi: 'HSSC, PSSSB या PPSC जैसी राज्य भर्तियों के लिए अक्सर आवश्यक।',
    },
  },
  {
    id: 'other-docs',
    group: 'additional',
    required: false,
    title: {
      en: 'Other documents required by the recruitment notice',
      hi: 'भर्ती अधिसूचना द्वारा मांगे गए अन्य दस्तावेज़',
    },
    description: {
      en: 'Examples include experience certificates, NOC, ex-servicemen discharge papers, or scribe declarations.',
      hi: 'उदाहरण के लिए अनुभव प्रमाण पत्र, NOC या अन्य विशिष्ट दस्तावेज़।',
    },
    toolLink: '/tools/image-compressor',
    toolLabel: {
      en: 'Open Image Compressor',
      hi: 'इमेज कंप्रेसर खोलें',
    },
  },
];
