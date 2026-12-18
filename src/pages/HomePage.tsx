import {
  AlertCircle,
  ArrowRight,
  CheckSquare,
  ChevronDown,
  Crop,
  ExternalLink,
  FileText,
  PenTool,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useDropzone, type FileRejection } from 'react-dropzone';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../components/LanguageContext';
import { usePendingFile } from '../components/PendingFileContext';
import { useToast } from '../components/ToastContext';
import { ToolIcon } from '../components/ToolIcons';
import { EXAM_REQUIREMENTS } from '../data/exams';
import { FAQS } from '../data/faqs';
import { getPdfTools, getPhotoTools } from '../data/tools';
import type { ToolDefinition, ToolId } from '../data/types';
import { useSEO } from '../hooks/useSEO';
import {
  MAX_IMAGE_SIZE_BYTES,
  MAX_PDF_SIZE_BYTES,
  formatBytes,
  validateImageFile,
  validatePdfFile,
} from '../utils/fileValidation';

type PreviewTab = 'photo' | 'signature' | 'pdf' | 'checklist';

function ToolCard({ tool, language }: { tool: ToolDefinition; language: 'en' | 'hi' }) {
  return (
    <Link
      to={tool.path}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-[0_1px_2px_rgba(20,43,74,0.03)] transition-all hover:border-[#2864DC]/50 hover:shadow-[0_6px_18px_rgba(20,43,74,0.06)]"
    >
      <div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2864DC] transition-colors group-hover:bg-[#142B4A] group-hover:text-white">
          <ToolIcon id={tool.id} className="h-5 w-5" aria-hidden="true" />
        </div>
        <h4 className="mt-5 font-display text-[17px] font-semibold text-[#202938]">
          {tool.name[language]}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          {tool.shortDescription[language]}
        </p>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[#E5EAF0] pt-4 text-xs text-[#64748B]">
        <span>Free · {tool.formatsLabel}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#2864DC]">
          Open
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function HomePage() {
  const { language, t } = useLanguage();
  const { setPendingFile } = usePendingFile();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState<PreviewTab>('photo');
  const [queuedFile, setQueuedFile] = useState<{ file: File; kind: 'image' | 'pdf' } | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  useSEO({
    title: 'FormReady India – Get Your Documents Ready. Apply With Confidence.',
    description:
      'Prepare photos, signatures, and PDF documents for online applications using simple browser-based tools. Explore SSC, UPSC, Railway, HSSC, and Punjab exam guides.',
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question.en,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer.en,
        },
      })),
    },
  });

  useEffect(() => {
    if (location.hash === '#how-it-works') {
      const target = document.getElementById('how-it-works');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const handleDrop = useCallback(
    (accepted: File[], rejections: FileRejection[]) => {
      if (rejections.length > 0) {
        const msg = 'Upload a JPG, JPEG, PNG, WebP image (max 15 MB) or PDF (max 50 MB).';
        setUploadError(msg);
        showToast(msg, 'error');
        return;
      }
      const file = accepted[0];
      if (!file) return;

      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      const check = isPdf
        ? validatePdfFile(file, MAX_PDF_SIZE_BYTES)
        : validateImageFile(file, MAX_IMAGE_SIZE_BYTES);

      if (!check.valid) {
        setUploadError(check.error ?? 'Invalid file.');
        showToast(check.error ?? 'Invalid file.', 'error');
        return;
      }

      setUploadError(null);
      setQueuedFile({ file, kind: isPdf ? 'pdf' : 'image' });
      showToast(`Selected ${file.name}. Pick a tool to continue.`, 'success');
    },
    [showToast]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    multiple: false,
    maxSize: MAX_PDF_SIZE_BYTES,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'application/pdf': ['.pdf'],
    },
  });

  const openWithFile = (toolId: ToolId, path: string) => {
    if (!queuedFile) return;
    setPendingFile(queuedFile.file, toolId);
    navigate(path);
  };

  const photoTools = getPhotoTools();
  const pdfTools = getPdfTools();

  const tabMeta: Record<
    PreviewTab,
    { label: string; icon: typeof Crop; title: string; detail: string; primaryPath: string; primaryLabel: string; secondaryPath?: string; secondaryLabel?: string }
  > = {
    photo: {
      label: 'Photo',
      icon: Crop,
      title: 'Passport Photo Resizer',
      detail: 'Resize to exact pixel width & height, lock aspect ratio, and export JPG, PNG, or WebP.',
      primaryPath: '/tools/photo-resizer',
      primaryLabel: 'Open Photo Resizer',
      secondaryPath: '/tools/image-converter',
      secondaryLabel: 'Format Converter',
    },
    signature: {
      label: 'Signature',
      icon: PenTool,
      title: 'Signature Preparation',
      detail: 'Adjust dimensions, gently clean white paper backgrounds, and keep pen strokes sharp.',
      primaryPath: '/tools/signature-resizer',
      primaryLabel: 'Open Signature Resizer',
      secondaryPath: '/tools/image-compressor',
      secondaryLabel: 'Compress Image',
    },
    pdf: {
      label: 'PDF Tools',
      icon: FileText,
      title: 'PDF Preparation Suite',
      detail: 'Optimize structure, merge multiple certificates, split ranges, or convert images to PDF.',
      primaryPath: '/tools/pdf-merger',
      primaryLabel: 'Open PDF Merger',
      secondaryPath: '/tools/image-to-pdf',
      secondaryLabel: 'Image to PDF',
    },
    checklist: {
      label: 'Checklist',
      icon: CheckSquare,
      title: 'Document Checklist',
      detail: 'Track photo, signature, ID, educational, and category documents locally with print support.',
      primaryPath: '/tools/document-checklist',
      primaryLabel: 'Open Checklist',
      secondaryPath: '/exams',
      secondaryLabel: 'Exam Guides',
    },
  };

  const currentTab = tabMeta[activeTab];

  return (
    <div className="bg-[#FAFBFC]">
      {/* Refined Two-Column Hero */}
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2864DC]">
              {t.hero.kicker}
            </p>
            <h1 className="mt-3 text-balance font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold leading-[1.12] tracking-tight text-[#142B4A]">
              {t.hero.heading}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#64748B]">
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 rounded-xl bg-[#142B4A] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1C3A63]"
              >
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/exams"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-6 py-3 text-sm font-medium text-[#142B4A] whitespace-nowrap transition-colors hover:border-[#142B4A] hover:bg-[#FAFBFC]"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>

            <p className="mt-6 text-xs text-[#64748B]">{t.hero.supportingText}</p>
          </div>

          {/* Functional Document Preparation Interface Preview */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#E5EAF0] bg-[#FAFBFC] p-5 shadow-[0_8px_28px_rgba(20,43,74,0.06)] sm:p-6">
              <div>
                <div
                  role="tablist"
                  aria-label="Document preparation workspace"
                  className="grid grid-cols-4 gap-1 rounded-xl border border-[#E5EAF0] bg-white p-1"
                >
                  {(Object.keys(tabMeta) as PreviewTab[]).map((key) => {
                    const TabIcon = tabMeta[key].icon;
                    const active = activeTab === key;
                    return (
                      <button
                        key={key}
                        id={`workspace-tab-${key}`}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-controls="workspace-tabpanel"
                        onClick={() => setActiveTab(key)}
                        className={`flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-medium whitespace-nowrap transition-colors sm:flex-row sm:gap-1.5 sm:px-2 sm:text-xs ${
                          active
                            ? 'bg-[#EEF4FF] text-[#142B4A]'
                            : 'text-[#64748B] hover:text-[#202938]'
                        }`}
                      >
                        <TabIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{tabMeta[key].label}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  id="workspace-tabpanel"
                  role="tabpanel"
                  aria-labelledby={`workspace-tab-${activeTab}`}
                  className="mt-4 rounded-xl border border-[#E5EAF0] bg-white p-5"
                >
                  <h2 className="font-display text-base font-semibold text-[#142B4A]">
                    {currentTab.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {currentTab.detail}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <Link
                      to={currentTab.primaryPath}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2864DC] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1F53BD]"
                    >
                      {currentTab.primaryLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {currentTab.secondaryPath && currentTab.secondaryLabel && (
                      <Link
                        to={currentTab.secondaryPath}
                        className="inline-flex items-center rounded-lg border border-[#E5EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#202938] transition-colors hover:bg-[#FAFBFC]"
                      >
                        {currentTab.secondaryLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Working Quick File Dropzone */}
              <div className="mt-4">
                {!queuedFile ? (
                  <div
                    {...getRootProps()}
                    className={`cursor-pointer rounded-xl border border-dashed px-4 py-5 text-center transition-colors ${
                      isDragActive
                        ? 'border-[#2864DC] bg-[#EEF4FF]'
                        : 'border-slate-300 bg-white hover:border-[#2864DC]'
                    }`}
                  >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-center sm:gap-2.5">
                      <Upload className="h-4 w-4 text-[#2864DC]" aria-hidden="true" />
                      <p className="text-xs font-medium text-[#202938]">
                        Drop a photo or PDF here to open directly in a tool
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      JPG, PNG, WebP (15 MB) or PDF (50 MB) · Stays on your device
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#E5EAF0] bg-white p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-[#202938]">
                        {queuedFile.file.name}{' '}
                        <span className="font-mono font-normal text-[#64748B]">
                          ({formatBytes(queuedFile.file.size)})
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setQueuedFile(null)}
                        className="text-xs font-medium text-[#64748B] hover:text-red-700"
                      >
                        Clear
                      </button>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {queuedFile.kind === 'image' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => openWithFile('photo-resizer', '/tools/photo-resizer')}
                            className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#dce8ff]"
                          >
                            Resize Photo
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openWithFile('signature-resizer', '/tools/signature-resizer')
                            }
                            className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#dce8ff]"
                          >
                            Signature Tool
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openWithFile('image-compressor', '/tools/image-compressor')
                            }
                            className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#dce8ff]"
                          >
                            Compress Image
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openWithFile('image-converter', '/tools/image-converter')
                            }
                            className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#dce8ff]"
                          >
                            Convert Format
                          </button>
                          <button
                            type="button"
                            onClick={() => openWithFile('image-to-pdf', '/tools/image-to-pdf')}
                            className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#dce8ff]"
                          >
                            Image to PDF
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => openWithFile('pdf-compressor', '/tools/pdf-compressor')}
                            className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#dce8ff]"
                          >
                            Compress PDF
                          </button>
                          <button
                            type="button"
                            onClick={() => openWithFile('pdf-merger', '/tools/pdf-merger')}
                            className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#dce8ff]"
                          >
                            Merge PDF
                          </button>
                          <button
                            type="button"
                            onClick={() => openWithFile('pdf-splitter', '/tools/pdf-splitter')}
                            className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#dce8ff]"
                          >
                            Split PDF
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {uploadError && (
                  <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {uploadError}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tool Discovery Experience */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142B4A] sm:text-3xl">
              {t.sections.toolsTitle}
            </h2>
            <p className="mt-2 text-sm text-[#64748B] sm:text-base">{t.sections.toolsSubtitle}</p>
          </div>
          <Link
            to="/tools"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2864DC] hover:text-[#1F53BD]"
          >
            {t.sections.viewAllTools}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 space-y-10">
          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-wider text-[#64748B]">
              {t.sections.photoToolsLabel}
            </h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} language={language} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-wider text-[#64748B]">
              {t.sections.pdfToolsLabel}
            </h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pdfTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} language={language} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Four-Step Workflow */}
      <section id="how-it-works" className="scroll-mt-20 border-y border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142B4A] sm:text-3xl">
              {t.sections.workflowTitle}
            </h2>
            <p className="mt-2 text-sm text-[#64748B] sm:text-base">{t.sections.workflowSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {t.steps.map((step, index) => (
              <div key={step.title} className="relative flex flex-col border-t-2 border-[#E5EAF0] pt-5">
                <span className="font-mono text-xs font-semibold text-[#2864DC] tabular-nums">
                  0{index + 1}.
                </span>
                <h3 className="mt-2.5 font-display text-base font-semibold text-[#202938]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Requirements Center Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142B4A] sm:text-3xl">
              {t.sections.examsTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#64748B] sm:text-base">
              {t.sections.examsSubtitle}
            </p>
          </div>
          <Link
            to="/exams"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2864DC] hover:text-[#1F53BD]"
          >
            {t.sections.viewAllExams}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">
          <div className="divide-y divide-[#E5EAF0]">
            {EXAM_REQUIREMENTS.map((exam) => (
              <div
                key={exam.id}
                className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <Link
                      to={`/exams/${exam.slug}`}
                      className="font-display text-base font-semibold text-[#142B4A] hover:text-[#2864DC]"
                    >
                      {exam.fullName}
                    </Link>
                    <span className="text-xs text-[#64748B]">
                      {exam.jurisdiction} · Checked {exam.lastVerifiedDate}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#64748B]">{exam.shortSummary}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <a
                    href={exam.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#142B4A]"
                  >
                    {exam.officialPortalLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    to={`/exams/${exam.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF0] bg-[#FAFBFC] px-3.5 py-2 text-xs font-medium text-[#142B4A] transition-colors hover:border-[#2864DC] hover:bg-[#EEF4FF]"
                  >
                    Guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs text-[#64748B]">
          FormReady India is an independent document preparation platform and is not affiliated with any government department.
        </p>
      </section>

      {/* Privacy-First Section */}
      <section className="border-y border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#16845B]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#142B4A] sm:text-3xl">
                {t.sections.privacyTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                {t.sections.privacySubtitle}
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
              {t.privacyPoints.map((pt) => (
                <div key={pt.title}>
                  <h3 className="font-display text-base font-semibold text-[#202938]">{pt.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{pt.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142B4A] sm:text-3xl">
              {t.sections.faqTitle}
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">{t.sections.faqSubtitle}</p>
          </div>
          <Link
            to="/faq"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2864DC] hover:text-[#1F53BD]"
          >
            {t.sections.viewAllFaqs}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 divide-y divide-[#E5EAF0] rounded-2xl border border-[#E5EAF0] bg-white px-6">
          {FAQS.slice(0, 4).map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`home-faq-${item.id}`}
                >
                  <span className="font-display text-[15px] font-semibold text-[#202938]">
                    {item.question[language]}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform ${
                      isOpen ? 'rotate-180 text-[#2864DC]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p id={`home-faq-${item.id}`} className="pb-5 pr-8 text-sm leading-relaxed text-[#64748B]">
                    {item.answer[language]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#142B4A]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.sections.finalCtaTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.sections.finalCtaSubtitle}
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#142B4A] whitespace-nowrap transition-colors hover:bg-[#EEF4FF]"
          >
            {t.sections.finalCtaButton}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
