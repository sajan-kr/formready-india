import { ArrowRight, ChevronRight, ExternalLink, Info, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getExamBySlug } from '../data/exams';
import type { RequirementField, VerificationStatus } from '../data/types';
import { useSEO } from '../hooks/useSEO';

function statusLabel(status: VerificationStatus): string {
  switch (status) {
    case 'verified':
      return 'Verified';
    case 'varies-by-notice':
      return 'Varies by notice';
    case 'check-notification':
    default:
      return 'Verify in notice';
  }
}

function RequirementTable({ title, fields }: { title: string; fields: RequirementField[] }) {
  return (
    <div className="rounded-2xl border border-[#E5EAF0] bg-white">
      <div className="border-b border-[#E5EAF0] px-6 py-4">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">{title}</h2>
      </div>
      <div className="divide-y divide-[#E5EAF0]">
        {fields.map((field) => (
          <div key={field.label} className="grid gap-2 px-6 py-4 sm:grid-cols-12 sm:items-start sm:gap-4">
            <div className="sm:col-span-4">
              <p className="text-sm font-medium text-[#142B4A]">{field.label}</p>
            </div>
            <div className="sm:col-span-6">
              <p className="text-sm text-[#202938]">{field.value}</p>
              {field.note && <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{field.note}</p>}
            </div>
            <div className="sm:col-span-2 sm:text-right">
              <span className="text-xs font-medium text-[#64748B]">{statusLabel(field.status)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExamDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const exam = slug ? getExamBySlug(slug) : undefined;

  useSEO({
    title: exam
      ? `${exam.name} Document Requirements & Checklist – FormReady India`
      : 'Exam Guide Not Found – FormReady India',
    description: exam
      ? `Document preparation guide, official website link (${exam.officialPortalLabel}), and checklist for ${exam.fullName}.`
      : 'The requested exam requirement guide could not be found.',
    canonicalPath: exam ? `/exams/${exam.slug}` : '/exams',
  });

  if (!exam) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#142B4A]">Exam guide not found</h1>
        <p className="mt-3 text-sm text-[#64748B]">
          Please browse the available exam requirement guides below.
        </p>
        <Link
          to="/exams"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33]"
        >
          View all exams
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAFBFC]">
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]">
            <Link to="/" className="hover:text-[#142B4A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link to="/exams" className="hover:text-[#142B4A]">
              Exam Requirements
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium text-[#202938]">{exam.name}</span>
          </nav>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs text-[#64748B]">
                {exam.jurisdiction} · Last checked {exam.lastVerifiedDate}
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
                {exam.fullName}
              </h1>
              <p className="mt-2.5 text-base leading-relaxed text-[#64748B]">
                {exam.shortSummary}
              </p>
            </div>
            <a
              href={exam.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#0D1D33]"
            >
              Visit {exam.officialPortalLabel}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 rounded-2xl border border-[#B7791F]/30 bg-[#FEF8EB] p-4 text-sm text-[#8A5A14]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B7791F]" aria-hidden="true" />
          <p className="leading-relaxed">{exam.overallVerificationNote}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <RequirementTable title="Photo requirements" fields={exam.photoRequirements} />
            <RequirementTable title="Signature requirements" fields={exam.signatureRequirements} />
            <RequirementTable title="File size limits" fields={exam.fileSizeLimits} />

            <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-[#142B4A]">
                Accepted file formats
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-[#202938]">
                {exam.acceptedFormats.map((fmt) => (
                  <li key={fmt}>{fmt}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E5EAF0] bg-white">
              <div className="border-b border-[#E5EAF0] px-6 py-4">
                <h2 className="font-display text-lg font-semibold text-[#142B4A]">
                  Document checklist
                </h2>
              </div>
              <ul className="divide-y divide-[#E5EAF0]">
                {exam.documentChecklist.map((item) => (
                  <li key={item.name} className="px-6 py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#142B4A]">{item.name}</p>
                      <span className="text-xs text-[#64748B]">{item.applicability}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{item.guidance}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-[#142B4A]">
                Important instructions
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#202938]">
                {exam.importantInstructions.map((inst) => (
                  <li key={inst} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94A3B8]" aria-hidden="true" />
                    <span>{inst}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
              <h2 className="font-display text-base font-semibold text-[#142B4A]">
                Official source links
              </h2>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#16845B]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Verified official government domains
              </p>
              <ul className="mt-4 space-y-3">
                {exam.additionalSources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-xs font-medium text-[#2864DC] transition-colors hover:border-[#2864DC] hover:bg-[#EEF4FF]"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[#E5EAF0] pt-3 text-xs leading-relaxed text-[#64748B]">
                FormReady India is an independent utility platform and is not affiliated with {exam.name} or any government body.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
              <h2 className="font-display text-base font-semibold text-[#142B4A]">
                Prepare files now
              </h2>
              <div className="mt-4 divide-y divide-[#E5EAF0]">
                {exam.recommendedToolPaths.map((tool) => (
                  <Link
                    key={tool.path}
                    to={tool.path}
                    className="flex items-center justify-between py-3 text-sm font-medium text-[#142B4A] transition-colors hover:text-[#2864DC]"
                  >
                    <span>{tool.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
