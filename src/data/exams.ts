import type { ExamRequirementRecord } from './types';

/**
 * Structured, admin-friendly exam requirement directory.
 *
 * IMPORTANT POLICY:
 * - Never invent government exam specifications, pixel dimensions, or KB limits.
 * - Distinguish verified official portal links from notification-specific rules.
 * - Always direct applicants to the latest official notification where rules vary
 *   by recruitment cycle, post, or portal update.
 */
export const EXAM_REQUIREMENTS: ExamRequirementRecord[] = [
  {
    id: 'ssc',
    slug: 'ssc',
    name: 'SSC',
    fullName: 'Staff Selection Commission (SSC)',
    shortSummary:
      'Central recruitment board conducting CGL, CHSL, MTS, GD Constable, and CPO examinations.',
    jurisdiction: 'Central Government',
    officialPortalUrl: 'https://ssc.gov.in',
    officialPortalLabel: 'ssc.gov.in',
    additionalSources: [
      {
        label: 'SSC Official Portal (Notices & OTR)',
        url: 'https://ssc.gov.in',
      },
    ],
    lastVerifiedDate: '2026-12-01',
    overallVerificationNote:
      'Official portal link verified. Upload specifications (including live photo capture vs file upload, pixel dimensions, and KB caps) vary across notifications—always confirm against the active exam notice on ssc.gov.in.',
    photoRequirements: [
      {
        label: 'Capture / Upload Method',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
        note: 'Recent SSC OTR and recruitment cycles may require live webcam/app photograph capture rather than static file uploads.',
      },
      {
        label: 'Dimensions & Background',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
      },
      {
        label: 'Date / Accessories Rules',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
        note: 'Verify rules regarding plain background, spectacles, caps, and clarity in the exact exam brochure.',
      },
    ],
    signatureRequirements: [
      {
        label: 'Format & Orientation',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
      },
      {
        label: 'Pixel Dimensions',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Minimum / Maximum Size',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
    ],
    acceptedFormats: ['Please check the official notification for each upload field.'],
    fileSizeLimits: [
      {
        label: 'Photograph',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Signature',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Certificates / Supporting PDFs',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
      },
    ],
    documentChecklist: [
      {
        name: 'One-Time Registration (OTR) Details',
        applicability: 'All applicants',
        guidance: 'Complete or verify OTR details on the official SSC portal before applying.',
      },
      {
        name: 'Photograph (live capture or scanned copy)',
        applicability: 'All applicants',
        guidance: 'Follow the exact method stated in the active notification.',
      },
      {
        name: 'Scanned Signature',
        applicability: 'All applicants',
        guidance: 'Ensure dark, clear ink on plain white paper without blur or cropping.',
      },
      {
        name: 'Valid Government Photo ID Proof',
        applicability: 'All applicants',
        guidance: 'Keep an accepted ID ready as listed in the notification (never store ID numbers in third-party websites).',
      },
      {
        name: 'Educational Qualification Certificates',
        applicability: 'All applicants',
        guidance: 'Matriculation (10th), 12th, or Graduation marksheets/roll numbers as applicable to the post.',
      },
      {
        name: 'Category / PwBD / Ex-Servicemen Certificate',
        applicability: 'If applicable',
        guidance: 'Check prescribed format and crucial date requirements in the official notice.',
      },
    ],
    importantInstructions: [
      'Always download the latest PDF notification from ssc.gov.in before resizing files.',
      'Do not rely on outdated blog specifications from previous exam years.',
      'Ensure your name and date of birth match exactly with your Matriculation certificate.',
      'Preview your final submitted application form before closing the portal.',
    ],
    recommendedToolPaths: [
      { label: 'Photo Resizer', path: '/tools/photo-resizer' },
      { label: 'Signature Resizer', path: '/tools/signature-resizer' },
      { label: 'Image Compressor', path: '/tools/image-compressor' },
      { label: 'Document Checklist', path: '/tools/document-checklist' },
    ],
  },
  {
    id: 'upsc',
    slug: 'upsc',
    name: 'UPSC',
    fullName: 'Union Public Service Commission (UPSC)',
    shortSummary:
      'Constitutional body conducting Civil Services, CDS, NDA, CAPF, IES, and Engineering Services examinations.',
    jurisdiction: 'Central Government',
    officialPortalUrl: 'https://upsc.gov.in',
    officialPortalLabel: 'upsc.gov.in',
    additionalSources: [
      {
        label: 'UPSC Online Application Portal',
        url: 'https://upsconline.nic.in',
      },
    ],
    lastVerifiedDate: '2026-12-01',
    overallVerificationNote:
      'Official portal links verified. Exact pixel sizes, PDF caps, name/date-on-photo rules, and certificate formats must be confirmed from the active UPSC examination notice.',
    photoRequirements: [
      {
        label: 'Dimensions & Aspect Ratio',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'File Size Limit',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Name / Date Overlay Rules',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
        note: 'Verify whether candidate name and date of photograph are required on the photograph in your specific exam cycle.',
      },
    ],
    signatureRequirements: [
      {
        label: 'Dimensions & Aspect Ratio',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'File Size Limit',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
    ],
    acceptedFormats: ['Please check the official notification for accepted photo, signature, and ID PDF formats.'],
    fileSizeLimits: [
      {
        label: 'Photograph',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Signature',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Photo Identity Card Document',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
      },
    ],
    documentChecklist: [
      {
        name: 'Passport-size Photograph',
        applicability: 'All applicants',
        guidance: 'Recent clear photograph adhering to the exact rules in the UPSC exam notice.',
      },
      {
        name: 'Scanned Signature',
        applicability: 'All applicants',
        guidance: 'Clear signature on plain white paper.',
      },
      {
        name: 'Accepted Photo Identity Card',
        applicability: 'All applicants',
        guidance: 'Keep the same ID card ready for upload (if asked) and for carrying to the examination hall.',
      },
      {
        name: 'Educational Qualification Details / Certificates',
        applicability: 'All applicants',
        guidance: 'As applicable for the specific examination and DAF stage.',
      },
      {
        name: 'Community / EWS / PwBD Certificates',
        applicability: 'If applicable',
        guidance: 'Verify issuing authority and valid financial year/crucial date in the official notification.',
      },
    ],
    importantInstructions: [
      'Read the "How to Apply" appendix inside the official UPSC examination notice word for word.',
      'Keep scanned documents readable—blurred or cropped IDs/photos can lead to rejection.',
      'Do not enter sensitive ID numbers on unofficial third-party websites.',
    ],
    recommendedToolPaths: [
      { label: 'Photo Resizer', path: '/tools/photo-resizer' },
      { label: 'Signature Resizer', path: '/tools/signature-resizer' },
      { label: 'PDF Compressor', path: '/tools/pdf-compressor' },
      { label: 'Document Checklist', path: '/tools/document-checklist' },
    ],
  },
  {
    id: 'railway',
    slug: 'railway',
    name: 'Railway',
    fullName: 'Railway Recruitment Boards (RRB)',
    shortSummary:
      'Indian Railways recruitment boards handling NTPC, ALP, Technician, JE, and Group D (Level 1) recruitment.',
    jurisdiction: 'Central Government (Indian Railways)',
    officialPortalUrl: 'https://www.rrbapply.gov.in',
    officialPortalLabel: 'rrbapply.gov.in',
    additionalSources: [
      {
        label: 'Indian Railways Official Website',
        url: 'https://indianrailways.gov.in',
      },
    ],
    lastVerifiedDate: '2026-12-01',
    overallVerificationNote:
      'Official portal links verified. Specific CEN (Centralised Employment Notice) documents determine exact pixel size, background color, and KB thresholds for every Railway recruitment.',
    photoRequirements: [
      {
        label: 'Dimensions & Resolution',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Background & Clarity Rules',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
      },
      {
        label: 'File Size Limit',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
    ],
    signatureRequirements: [
      {
        label: 'Dimensions & Ink Rules',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
        note: 'Many RRB notices prohibit block/capital-letter signatures—check your active CEN notice.',
      },
      {
        label: 'File Size Limit',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
    ],
    acceptedFormats: ['Please check the official CEN notification for accepted file formats.'],
    fileSizeLimits: [
      {
        label: 'Photograph',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Signature',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Caste / Fee Exemption / Scribe Certificates',
        value: 'If applicable — check official notification.',
        status: 'check-notification',
      },
    ],
    documentChecklist: [
      {
        name: 'Recent Color Photograph',
        applicability: 'All applicants',
        guidance: 'Confirm background, recency, and framing rules in the relevant CEN PDF.',
      },
      {
        name: 'Scanned Signature',
        applicability: 'All applicants',
        guidance: 'Follow running-hand/ink instructions from the official CEN notice.',
      },
      {
        name: 'Educational Certificates',
        applicability: 'All applicants',
        guidance: '10th, ITI, Diploma, or Degree records as required by the post.',
      },
      {
        name: 'Category / EBC / Ex-Servicemen / PwBD Certificate',
        applicability: 'If applicable',
        guidance: 'Keep certificates ready in the prescribed annexure format if requested.',
      },
      {
        name: 'Accepted Identity Proof',
        applicability: 'All applicants',
        guidance: 'Refer to the official CEN notice for accepted ID verification steps.',
      },
    ],
    importantInstructions: [
      'Check the exact CEN number (Centralised Employment Notice) corresponding to the post you are applying for.',
      'Ensure you apply only through official regional RRB links or rrbapply.gov.in.',
      'Save a copy of your final submitted application and payment receipt locally.',
    ],
    recommendedToolPaths: [
      { label: 'Photo Resizer', path: '/tools/photo-resizer' },
      { label: 'Signature Resizer', path: '/tools/signature-resizer' },
      { label: 'PDF Merger', path: '/tools/pdf-merger' },
      { label: 'PDF Compressor', path: '/tools/pdf-compressor' },
    ],
  },
  {
    id: 'hssc',
    slug: 'hssc',
    name: 'HSSC',
    fullName: 'Haryana Staff Selection Commission (HSSC)',
    shortSummary:
      'State recruitment commission for Group C, Group D, CET, Police, and technical vacancies in Haryana.',
    jurisdiction: 'State Government (Haryana)',
    officialPortalUrl: 'https://hssc.gov.in',
    officialPortalLabel: 'hssc.gov.in',
    additionalSources: [
      {
        label: 'HSSC Official Notifications',
        url: 'https://hssc.gov.in',
      },
    ],
    lastVerifiedDate: '2026-12-01',
    overallVerificationNote:
      'Official portal link verified. Document upload requirements, CET registration records, and size caps vary by HSSC advertisement number—always verify directly on hssc.gov.in.',
    photoRequirements: [
      {
        label: 'Dimensions & Background',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'File Size Limit',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
    ],
    signatureRequirements: [
      {
        label: 'Dimensions & Format',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
      },
      {
        label: 'File Size Limit',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
    ],
    acceptedFormats: ['Please check the official HSSC advertisement for accepted formats.'],
    fileSizeLimits: [
      {
        label: 'Photograph & Signature',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Educational & Domicile Certificates',
        value: 'Please refer to the latest official recruitment notification.',
        status: 'check-notification',
      },
    ],
    documentChecklist: [
      {
        name: 'Passport-size Photograph',
        applicability: 'All applicants',
        guidance: 'Follow the exact photograph instructions in the active HSSC advertisement.',
      },
      {
        name: 'Scanned Signature',
        applicability: 'All applicants',
        guidance: 'Ensure clear signature on white paper with good contrast.',
      },
      {
        name: 'Educational Qualification Certificates',
        applicability: 'All applicants',
        guidance: 'Check Hindi/Sanskrit at Matric/Higher level eligibility notes where applicable.',
      },
      {
        name: 'Haryana Resident / Domicile Certificate',
        applicability: 'If applicable',
        guidance: 'Verify requirement in the specific advertisement notice.',
      },
      {
        name: 'Category / Reservation / Supporting Certificates',
        applicability: 'If applicable',
        guidance: 'Keep scanned PDFs crisp and under the portal limit.',
      },
      {
        name: 'CET Registration / Score Details',
        applicability: 'Where applicable',
        guidance: 'Check whether the advertisement requires CET reference details.',
      },
    ],
    importantInstructions: [
      'Always read the exact Advertisement Number PDF published on hssc.gov.in.',
      'Combine multi-page mark sheets cleanly if a single PDF upload is requested.',
      'Check corrigenda and date-extension notices periodically before submitting.',
    ],
    recommendedToolPaths: [
      { label: 'Photo Resizer', path: '/tools/photo-resizer' },
      { label: 'Signature Resizer', path: '/tools/signature-resizer' },
      { label: 'PDF Merger', path: '/tools/pdf-merger' },
      { label: 'PDF Splitter', path: '/tools/pdf-splitter' },
    ],
  },
  {
    id: 'punjab-government',
    slug: 'punjab-government',
    name: 'Punjab Government',
    fullName: 'Punjab Government Recruitment (PSSSB & PPSC)',
    shortSummary:
      'State recruitment bodies in Punjab including PSSSB (Group C/clerical/patwari/excise) and PPSC (State Civil Services & officers).',
    jurisdiction: 'State Government (Punjab)',
    officialPortalUrl: 'https://sssb.punjab.gov.in',
    officialPortalLabel: 'sssb.punjab.gov.in',
    additionalSources: [
      {
        label: 'Punjab Public Service Commission (PPSC)',
        url: 'https://ppsc.gov.in',
      },
    ],
    lastVerifiedDate: '2026-12-01',
    overallVerificationNote:
      'Official portal links verified. PSSSB, PPSC, and departmental Punjab portals publish independent advertisement rules—verify all upload specifications inside the exact recruitment PDF.',
    photoRequirements: [
      {
        label: 'Dimensions & Background',
        value: 'Please check the official notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'File Size Limit',
        value: 'Please check the official notification.',
        status: 'varies-by-notice',
      },
    ],
    signatureRequirements: [
      {
        label: 'Dimensions & Format',
        value: 'Please check the official notification.',
        status: 'check-notification',
      },
      {
        label: 'File Size Limit',
        value: 'Please check the official notification.',
        status: 'varies-by-notice',
      },
    ],
    acceptedFormats: ['Please check the official PSSSB / PPSC / department notification.'],
    fileSizeLimits: [
      {
        label: 'Photograph & Signature',
        value: 'Please check the official notification.',
        status: 'varies-by-notice',
      },
      {
        label: 'Supporting Certificates',
        value: 'Please check the official notification.',
        status: 'check-notification',
      },
    ],
    documentChecklist: [
      {
        name: 'Passport-size Photograph',
        applicability: 'All applicants',
        guidance: 'Confirm size and background rules in the official advertisement.',
      },
      {
        name: 'Scanned Signature',
        applicability: 'All applicants',
        guidance: 'Keep strokes clear and properly cropped.',
      },
      {
        name: 'Punjabi Qualification / Matric Certificate',
        applicability: 'Check advertisement',
        guidance: 'Many Punjab recruitments list Punjabi language criteria—verify in the official notice.',
      },
      {
        name: 'Educational Certificates & Mark Sheets',
        applicability: 'All applicants',
        guidance: 'Keep 10th, 12th, Graduation, or technical diplomas organized.',
      },
      {
        name: 'Category / Punjab Residence Certificate',
        applicability: 'If applicable',
        guidance: 'Verify format and issuing date requirements in the recruitment PDF.',
      },
      {
        name: 'Accepted Photo Identity Document',
        applicability: 'All applicants',
        guidance: 'Keep a valid ID ready for application verification and exam day.',
      },
    ],
    importantInstructions: [
      'Confirm whether your vacancy is administered by PSSSB (sssb.punjab.gov.in), PPSC (ppsc.gov.in), or a specific state department portal.',
      'Always follow the exact document size limits printed inside the official advertisement.',
      'Verify spelling of your name and father/mother name carefully before final locking.',
    ],
    recommendedToolPaths: [
      { label: 'Photo Resizer', path: '/tools/photo-resizer' },
      { label: 'Signature Resizer', path: '/tools/signature-resizer' },
      { label: 'Image Compressor', path: '/tools/image-compressor' },
      { label: 'Document Checklist', path: '/tools/document-checklist' },
    ],
  },
];

export function getExamBySlug(slug: string): ExamRequirementRecord | undefined {
  return EXAM_REQUIREMENTS.find((exam) => exam.slug === slug);
}
