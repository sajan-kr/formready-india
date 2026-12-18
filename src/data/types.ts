export type Language = 'en' | 'hi';

export interface LocalizedText {
  en: string;
  hi: string;
}

export type ToolId =
  | 'photo-resizer'
  | 'signature-resizer'
  | 'image-compressor'
  | 'image-converter'
  | 'pdf-compressor'
  | 'pdf-merger'
  | 'pdf-splitter'
  | 'image-to-pdf'
  | 'document-checklist';

export interface ToolDefinition {
  id: ToolId;
  slug: string;
  path: string;
  category: 'image' | 'pdf' | 'checklist';
  featuredOnHome: boolean;
  name: LocalizedText;
  shortDescription: LocalizedText;
  formatsLabel: string;
  seoTitle: string;
  seoDescription: string;
  introParagraph: string;
  howToSteps: string[];
  tips: string[];
  relatedToolIds: ToolId[];
  isPublished: boolean;
}

export type VerificationStatus = 'verified' | 'varies-by-notice' | 'check-notification';

export interface RequirementField {
  label: string;
  value: string;
  status: VerificationStatus;
  note?: string;
}

export interface ExamRequirementRecord {
  id: string;
  slug: string;
  name: string;
  fullName: string;
  shortSummary: string;
  jurisdiction: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  additionalSources: Array<{
    label: string;
    url: string;
  }>;
  lastVerifiedDate: string; // ISO date string
  overallVerificationNote: string;
  photoRequirements: RequirementField[];
  signatureRequirements: RequirementField[];
  acceptedFormats: string[];
  fileSizeLimits: RequirementField[];
  documentChecklist: Array<{
    name: string;
    applicability: string;
    guidance: string;
  }>;
  importantInstructions: string[];
  recommendedToolPaths: Array<{
    label: string;
    path: string;
  }>;
}

export interface FaqItem {
  id: string;
  category: 'general' | 'privacy' | 'tools' | 'exams';
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ChecklistItemDef {
  id: string;
  group: 'identity' | 'media' | 'education' | 'category' | 'additional';
  title: LocalizedText;
  description: LocalizedText;
  required: boolean;
  toolLink?: string;
  toolLabel?: LocalizedText;
}
