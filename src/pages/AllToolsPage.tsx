import { ArrowRight, Lock } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../components/LanguageContext';
import { ToolIcon } from '../components/ToolIcons';
import { TOOLS } from '../data/tools';
import { useSEO } from '../hooks/useSEO';

type FilterCategory = 'all' | 'image' | 'pdf' | 'checklist';

export function AllToolsPage() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<FilterCategory>('all');

  useSEO({
    title: 'All Document Tools – FormReady India',
    description:
      'Browse all free browser-based document tools: Photo Resizer, Signature Resizer, Image Compressor, Image Format Converter, PDF Compressor, PDF Merger, PDF Splitter, Image to PDF, and Document Checklist.',
    canonicalPath: '/tools',
  });

  const publishedTools = TOOLS.filter((tool) => tool.isPublished);
  const filteredTools =
    filter === 'all' ? publishedTools : publishedTools.filter((tool) => tool.category === filter);

  return (
    <div className="bg-[#FAFBFC]">
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
            {t.nav.allTools}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#64748B]">
            Choose a utility to prepare photos, signatures, PDFs, or your printable document checklist inside your browser.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter tools by type"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E5EAF0] bg-[#FAFBFC] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All tools (9)' },
                  { id: 'image', label: 'Photo & Image (4)' },
                  { id: 'pdf', label: 'PDF Tools (4)' },
                  { id: 'checklist', label: 'Checklist (1)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    filter === tab.id
                      ? 'bg-white text-[#142B4A] shadow-xs'
                      : 'text-[#64748B] hover:text-[#202938]'
                  }`}
                  aria-pressed={filter === tab.id}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <Lock className="h-3.5 w-3.5 text-[#16845B]" aria-hidden="true" />
              <span>{t.privacyBanner}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link
              key={tool.id}
              to={tool.path}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-[0_1px_2px_rgba(20,43,74,0.03)] transition-all hover:border-[#2864DC]/50 hover:shadow-[0_6px_18px_rgba(20,43,74,0.06)]"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2864DC] transition-colors group-hover:bg-[#142B4A] group-hover:text-white">
                  <ToolIcon id={tool.id} className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-lg font-semibold text-[#202938]">
                  {tool.name[language]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {tool.shortDescription[language]}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E5EAF0] pt-4 text-xs text-[#64748B]">
                <span>Free · {tool.formatsLabel}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#2864DC]">
                  Open tool
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
