import type { Language } from './types';

export const UI_STRINGS: Record<
  Language,
  {
    nav: {
      home: string;
      allTools: string;
      exams: string;
      howItWorks: string;
      about: string;
      exploreTools: string;
    };
    hero: {
      kicker: string;
      heading: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      supportingText: string;
    };
    sections: {
      toolsTitle: string;
      toolsSubtitle: string;
      photoToolsLabel: string;
      pdfToolsLabel: string;
      viewAllTools: string;
      workflowTitle: string;
      workflowSubtitle: string;
      examsTitle: string;
      examsSubtitle: string;
      viewAllExams: string;
      privacyTitle: string;
      privacySubtitle: string;
      faqTitle: string;
      faqSubtitle: string;
      viewAllFaqs: string;
      finalCtaTitle: string;
      finalCtaSubtitle: string;
      finalCtaButton: string;
    };
    steps: Array<{ title: string; description: string }>;
    privacyPoints: Array<{ title: string; description: string }>;
    footer: {
      tagline: string;
      description: string;
      disclaimer: string;
      copyright: string;
    };
    privacyBanner: string;
  }
> = {
  en: {
    nav: {
      home: 'Home',
      allTools: 'All Tools',
      exams: 'Exam Requirements',
      howItWorks: 'How It Works',
      about: 'About Us',
      exploreTools: 'Explore Tools',
    },
    hero: {
      kicker: 'DOCUMENT PREPARATION PLATFORM',
      heading: 'Get Your Documents Ready. Apply With Confidence.',
      description:
        'Prepare photos, signatures and PDF documents for online applications using simple, easy-to-use tools.',
      primaryCta: 'Explore Free Tools',
      secondaryCta: 'View Exam Requirements',
      supportingText: 'Simple tools. Clear instructions. More confidence before you apply.',
    },
    sections: {
      toolsTitle: 'Everything You Need to Prepare Your Documents',
      toolsSubtitle: 'Choose a tool and prepare your files in a few simple steps.',
      photoToolsLabel: 'Photo & Signature Tools',
      pdfToolsLabel: 'PDF Document Tools',
      viewAllTools: 'View all tools',
      workflowTitle: 'Prepare Your Documents in Four Simple Steps',
      workflowSubtitle: 'A straightforward workflow from original scan to upload-ready file.',
      examsTitle: 'Exam Requirements Center',
      examsSubtitle:
        'Official portal links, verification dates, and checklists for major Indian recruitment boards.',
      viewAllExams: 'Open Exam Center',
      privacyTitle: 'Built for privacy and clarity',
      privacySubtitle:
        'Most online applications involve personal photos and certificates. FormReady India keeps processing inside your browser.',
      faqTitle: 'Common questions',
      faqSubtitle: 'Honest answers about how files are handled, tool limits, and official exam sources.',
      viewAllFaqs: 'View all FAQs',
      finalCtaTitle: 'Ready to prepare your next application?',
      finalCtaSubtitle:
        'Start with any photo, signature, or PDF utility directly in your browser—no account required.',
      finalCtaButton: 'Explore Free Tools',
    },
    steps: [
      {
        title: 'Select your required tool.',
        description: 'Pick Photo Resizer, Signature Resizer, Image to PDF, or any PDF utility.',
      },
      {
        title: 'Upload your document.',
        description: 'Choose a file from your device. It stays inside your browser session.',
      },
      {
        title: 'Adjust the required settings.',
        description: 'Set dimensions, quality, format, page sizes, or page ranges cleanly.',
      },
      {
        title: 'Preview and download.',
        description: 'Inspect visual clarity and exact byte size before saving your file.',
      },
    ],
    privacyPoints: [
      {
        title: 'Browser-local processing',
        description:
          'All image and PDF tools run directly on your device. Uploaded files are not transmitted to FormReady India servers.',
      },
      {
        title: 'No account required',
        description:
          'Use resizing, conversion, compression, merge, split, and checklist tools immediately without signing up.',
      },
      {
        title: 'No sensitive ID storage',
        description:
          'We do not collect Aadhaar numbers, PAN details, certificates, or portal login credentials.',
      },
      {
        title: 'Verified official references',
        description:
          'Whenever exam specifications vary by notice, we link straight to the official recruitment website rather than guessing.',
      },
    ],
    footer: {
      tagline: 'Get Your Documents Ready. Apply With Confidence.',
      description:
        'An independent browser-based document utility platform helping Indian students and job applicants prepare clean files before applying on official portals.',
      disclaimer:
        'FormReady India is an independent document preparation platform and is not affiliated with any government department.',
      copyright: 'FormReady India. All rights reserved.',
    },
    privacyBanner:
      'Files remain on your device and are processed locally inside your browser.',
  },
  hi: {
    nav: {
      home: 'होम',
      allTools: 'सभी टूल',
      exams: 'परीक्षा आवश्यकताएं',
      howItWorks: 'कैसे काम करता है',
      about: 'हमारे बारे में',
      exploreTools: 'टूल देखें',
    },
    hero: {
      kicker: 'दस्तावेज़ तैयारी प्लेटफ़ॉर्म',
      heading: 'अपने दस्तावेज़ तैयार करें। आत्मविश्वास के साथ आवेदन करें।',
      description:
        'सरल और उपयोग में आसान टूल की मदद से ऑनलाइन आवेदनों के लिए फोटो, हस्ताक्षर और PDF दस्तावेज़ तैयार करें।',
      primaryCta: 'निःशुल्क टूल देखें',
      secondaryCta: 'परीक्षा नियम देखें',
      supportingText: 'सरल टूल। स्पष्ट निर्देश। आवेदन से पहले अधिक आत्मविश्वास।',
    },
    sections: {
      toolsTitle: 'अपने दस्तावेज़ तैयार करने के लिए आवश्यक सभी टूल',
      toolsSubtitle: 'एक टूल चुनें और कुछ सरल चरणों में अपनी फ़ाइलें तैयार करें।',
      photoToolsLabel: 'फोटो और हस्ताक्षर टूल',
      pdfToolsLabel: 'PDF दस्तावेज़ टूल',
      viewAllTools: 'सभी टूल देखें',
      workflowTitle: 'चार सरल चरणों में अपने दस्तावेज़ तैयार करें',
      workflowSubtitle: 'मूल स्कैन से अपलोड के लिए तैयार फ़ाइल तक की सरल प्रक्रिया।',
      examsTitle: 'परीक्षा आवश्यकता केंद्र',
      examsSubtitle:
        'प्रमुख भारतीय भर्ती बोर्डों के लिए आधिकारिक पोर्टल लिंक, सत्यापन तिथि और चेकलिस्ट।',
      viewAllExams: 'परीक्षा केंद्र खोलें',
      privacyTitle: 'गोपनीयता और स्पष्टता के लिए निर्मित',
      privacySubtitle:
        'ऑनलाइन आवेदनों में व्यक्तिगत फोटो और प्रमाण पत्र शामिल होते हैं। FormReady India प्रोसेसिंग को आपके ब्राउज़र के भीतर रखता है।',
      faqTitle: 'सामान्य प्रश्न',
      faqSubtitle: 'फ़ाइल हैंडलिंग, टूल सीमाओं और आधिकारिक परीक्षा स्रोतों के बारे में स्पष्ट उत्तर।',
      viewAllFaqs: 'सभी प्रश्न देखें',
      finalCtaTitle: 'क्या आप अगला आवेदन तैयार करने के लिए तैयार हैं?',
      finalCtaSubtitle:
        'बिना खाता बनाए सीधे अपने ब्राउज़र में फोटो, हस्ताक्षर या PDF टूल का उपयोग शुरू करें।',
      finalCtaButton: 'निःशुल्क टूल देखें',
    },
    steps: [
      {
        title: 'अपना आवश्यक टूल चुनें।',
        description: 'फोटो रीसाइज़र, हस्ताक्षर रीसाइज़र, इमेज से PDF या कोई भी PDF टूल चुनें।',
      },
      {
        title: 'अपना दस्तावेज़ अपलोड करें।',
        description: 'अपने डिवाइस से फ़ाइल चुनें। यह आपके ब्राउज़र सेशन में ही रहती है।',
      },
      {
        title: 'आवश्यक सेटिंग्स समायोजित करें।',
        description: 'आयाम, क्वालिटी, फॉर्मेट, पेज साइज़ या पेज रेंज आसानी से सेट करें।',
      },
      {
        title: 'प्रीव्यू देखें और डाउनलोड करें।',
        description: 'फ़ाइल सेव करने से पहले स्पष्टता और सटीक फ़ाइल आकार की जांच करें।',
      },
    ],
    privacyPoints: [
      {
        title: 'ब्राउज़र-लोकल प्रोसेसिंग',
        description:
          'सभी इमेज और PDF टूल सीधे आपके डिवाइस पर काम करते हैं। फ़ाइलें सर्वर पर अपलोड नहीं की जातीं।',
      },
      {
        title: 'खाते की आवश्यकता नहीं',
        description:
          'बिना साइन-अप किए तुरंत रीसाइज़, कन्वर्ज़न, कंप्रेशन, मर्ज, स्प्लिट और चेकलिस्ट का उपयोग करें।',
      },
      {
        title: 'संवेदनशील आईडी का संग्रह नहीं',
        description:
          'हम आधार नंबर, पैन विवरण, प्रमाण पत्र या पोर्टल पासवर्ड एकत्र नहीं करते हैं।',
      },
      {
        title: 'सत्यापित आधिकारिक संदर्भ',
        description:
          'जहां नियम अधिसूचना के अनुसार बदलते हैं, वहां हम अनुमान लगाने के बजाय सीधे आधिकारिक वेबसाइट का लिंक देते हैं।',
      },
    ],
    footer: {
      tagline: 'अपने दस्तावेज़ तैयार करें। आत्मविश्वास के साथ आवेदन करें।',
      description:
        'एक स्वतंत्र ब्राउज़र-आधारित दस्तावेज़ उपयोगिता प्लेटफ़ॉर्म जो भारतीय छात्रों और नौकरी आवेदकों को साफ फ़ाइलें तैयार करने में मदद करता है।',
      disclaimer:
        'FormReady India एक स्वतंत्र दस्तावेज़ तैयारी प्लेटफ़ॉर्म है और यह किसी भी सरकारी विभाग से संबद्ध नहीं है।',
      copyright: 'FormReady India. सर्वाधिकार सुरक्षित।',
    },
    privacyBanner:
      'फ़ाइलें आपके डिवाइस पर रहती हैं और सीधे आपके ब्राउज़र के भीतर प्रोसेस होती हैं।',
  },
};
