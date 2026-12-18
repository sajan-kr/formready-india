import type { FaqItem } from './types';

export const FAQS: FaqItem[] = [
  {
    id: 'faq-privacy',
    category: 'privacy',
    question: {
      en: 'Are my photos, signatures, or PDFs uploaded to a server?',
      hi: 'क्या मेरी फोटो, हस्ताक्षर या PDF किसी सर्वर पर अपलोड किए जाते हैं?',
    },
    answer: {
      en: 'No. Every tool in FormReady India—including Photo Resizer, Signature Resizer, Image Compressor, PDF Compressor, PDF Merger, and PDF Splitter—runs directly in your web browser. Your files never leave your device.',
      hi: 'नहीं। FormReady India के सभी टूल आपके ब्राउज़र में स्थानीय रूप से काम करते हैं। आपकी फ़ाइलें आपके डिवाइस से बाहर नहीं जातीं।',
    },
  },
  {
    id: 'faq-free',
    category: 'general',
    question: {
      en: 'Is FormReady India free to use?',
      hi: 'क्या FormReady India का उपयोग निःशुल्क है?',
    },
    answer: {
      en: 'All basic single-file tools (photo resizing, signature resizing, image compression, basic PDF tools, and the document checklist) are currently free to use without sign-up. Optional workflow features such as batch processing are planned separately on the Pricing page.',
      hi: 'सभी बुनियादी टूल (फोटो रीसाइज़, हस्ताक्षर रीसाइज़, इमेज कंप्रेस, PDF टूल और चेकलिस्ट) बिना लॉग-इन के निःशुल्क उपलब्ध हैं।',
    },
  },
  {
    id: 'faq-affiliation',
    category: 'exams',
    question: {
      en: 'Is FormReady India affiliated with SSC, UPSC, Railway, or any government board?',
      hi: 'क्या FormReady India किसी सरकारी विभाग या भर्ती बोर्ड से जुड़ा है?',
    },
    answer: {
      en: 'No. FormReady India is an independent utility platform built to help applicants prepare document files. We are not affiliated with, endorsed by, or connected to any central or state government department.',
      hi: 'नहीं। FormReady India एक स्वतंत्र दस्तावेज़ तैयारी प्लेटफ़ॉर्म है। यह किसी भी सरकारी विभाग या भर्ती बोर्ड से संबद्ध नहीं है।',
    },
  },
  {
    id: 'faq-requirements',
    category: 'exams',
    question: {
      en: 'Why do exam pages ask me to check the official notification?',
      hi: 'परीक्षा पेज पर आधिकारिक अधिसूचना जांचने को क्यों कहा जाता है?',
    },
    answer: {
      en: 'Recruitment boards frequently update photo capture methods, pixel sizes, and KB limits between exam cycles. Instead of publishing outdated or guessed numbers, we link straight to the official portal so you always follow the active notice.',
      hi: 'भर्ती बोर्ड समय-समय पर फोटो, आकार और फ़ाइल लिमिट के नियम बदलते रहते हैं। गलत या पुरानी जानकारी से बचने के लिए हम आपको सीधे आधिकारिक पोर्टल का लिंक देते हैं।',
    },
  },
  {
    id: 'faq-pdf-compress',
    category: 'tools',
    question: {
      en: 'Why did my scanned PDF not shrink after using the PDF Compressor?',
      hi: 'PDF कंप्रेस करने के बाद मेरी स्कैन की गई PDF का आकार क्यों नहीं घटा?',
    },
    answer: {
      en: 'Browser-side PDF optimization cleans up internal PDF structure and redundant metadata losslessly without degrading embedded images. If your PDF is mostly compressed phone scans, compress the original images first using our Image Compressor before creating a PDF.',
      hi: 'ब्राउज़र-साइड PDF ऑप्टिमाइज़ेशन बिना गुणवत्ता घटाए आंतरिक संरचना और मेटाडेटा को साफ करता है। यदि PDF पहले से ही भारी स्कैन की गई इमेज से बनी है, तो पहले इमेज को कंप्रेस करें।',
    },
  },
  {
    id: 'faq-signature-bg',
    category: 'tools',
    question: {
      en: 'How does the signature white background remover work?',
      hi: 'हस्ताक्षर का बैकग्राउंड हटाने वाला फ़ीचर कैसे काम करता है?',
    },
    answer: {
      en: 'It uses a brightness threshold to turn light paper pixels into pure white (or transparent for PNG/WebP). It works best for dark pen ink on evenly lit white paper and is not designed for heavily shadowed or patterned photos.',
      hi: 'यह ब्राइटनेस थ्रेशोल्ड का उपयोग करके हल्के कागज़ के पिक्सेल को सफेद (या पारदर्शी) बनाता है। यह सादे सफेद कागज़ पर गहरे पेन के हस्ताक्षर के लिए सबसे बेहतर काम करता है।',
    },
  },
];
