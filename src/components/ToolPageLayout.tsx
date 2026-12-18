import { ArrowRight, ChevronRight, Lock } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { getToolById } from '../data/tools';
import type { ToolDefinition } from '../data/types';
import { useSEO } from '../hooks/useSEO';
import { useLanguage } from './LanguageContext';
import { ToolIcon } from './ToolIcons';

interface ToolPageLayoutProps {
  tool: ToolDefinition;
  children: ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const { language, t } = useLanguage();

  useSEO({
    title: tool.seoTitle,
    description: tool.seoDescription,
    canonicalPath: tool.path,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `${tool.name.en} – FormReady India`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      description: tool.seoDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
  });

  const relatedTools = tool.relatedToolIds
    .map((id) => getToolById(id))
    .filter((item): item is ToolDefinition => Boolean(item));

  return (
    <div className="bg-[#FAFBFC]">
      <section className="no-print border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]">
            <Link to="/" className="hover:text-[#142B4A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link to="/tools" className="hover:text-[#142B4A]">
              All Tools
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium text-[#202938]">{tool.name[language]}</span>
          </nav>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
                {tool.name[language]}
              </h1>
              <p className="mt-2.5 text-base leading-relaxed text-[#64748B]">
                {tool.shortDescription[language]}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#64748B] lg:shrink-0">
              <Lock className="h-3.5 w-3.5 text-[#16845B]" aria-hidden="true" />
              <span>{t.privacyBanner}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {children}
      </section>

      <section className="no-print border-t border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-display text-xl font-bold text-[#142B4A]">
                About {tool.name.en}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
                {tool.introParagraph}
              </p>

              <h3 className="mt-8 font-display text-lg font-semibold text-[#142B4A]">
                How to use this tool
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#202938]">
                {tool.howToSteps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="pt-0.5 font-mono text-xs font-medium text-[#2864DC] tabular-nums">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <h3 className="mt-8 font-display text-lg font-semibold text-[#142B4A]">
                Practical notes
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#64748B]">
                {tool.tips.map((tip) => (
                  <li key={tip} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-[#142B4A]">
                Related tools
              </h3>
              <div className="mt-4 divide-y divide-[#E5EAF0] border-y border-[#E5EAF0]">
                {relatedTools.map((rel) => (
                  <Link
                    key={rel.id}
                    to={rel.path}
                    className="group flex items-center justify-between gap-3 py-3.5 transition-colors hover:text-[#2864DC]"
                  >
                    <span className="flex items-center gap-3">
                      <ToolIcon
                        id={rel.id}
                        className="h-4 w-4 text-[#64748B] transition-colors group-hover:text-[#2864DC]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-[#202938] group-hover:text-[#2864DC]">
                        {rel.name[language]}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2864DC]" />
                  </Link>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-[#E5EAF0] bg-[#EEF4FF]/60 p-5">
                <p className="text-sm font-semibold text-[#142B4A]">Need official exam rules?</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                  Always refer to the latest official recruitment notification for exact dimensions and file limits.
                </p>
                <Link
                  to="/exams"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2864DC] hover:text-[#1F53BD]"
                >
                  Open Exam Requirements Center
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
