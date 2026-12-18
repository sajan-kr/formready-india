import { ArrowRight, ExternalLink, Info, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EXAM_REQUIREMENTS } from '../data/exams';
import { useSEO } from '../hooks/useSEO';

type ExamCategoryFilter = 'all' | 'central' | 'state';

export function ExamRequirementsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ExamCategoryFilter>('all');

  useSEO({
    title: 'Exam Requirements Center – SSC, UPSC, Railway, HSSC, Punjab | FormReady India',
    description:
      'Search official recruitment portals, verification dates, and document checklists for SSC, UPSC, Railway (RRB), HSSC, and Punjab Government jobs.',
    canonicalPath: '/exams',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXAM_REQUIREMENTS.filter((exam) => {
      const isCentral = exam.jurisdiction.toLowerCase().includes('central');
      if (category === 'central' && !isCentral) return false;
      if (category === 'state' && isCentral) return false;
      if (!q) return true;
      return (
        exam.name.toLowerCase().includes(q) ||
        exam.fullName.toLowerCase().includes(q) ||
        exam.shortSummary.toLowerCase().includes(q) ||
        exam.officialPortalLabel.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="bg-[#FAFBFC]">
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
            Exam Requirements Center
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#64748B]">
            Search official recruitment websites, verification dates, and document preparation checklists for major Indian government examinations.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SSC, UPSC, Railway, HSSC, Punjab..."
                aria-label="Search exam requirements"
                className="w-full rounded-xl border border-[#E5EAF0] bg-[#FAFBFC] py-2.5 pl-10 pr-4 text-sm text-[#202938] placeholder:text-[#64748B] focus:border-[#2864DC] focus:bg-white focus:outline-none"
              />
            </div>

            <div
              role="group"
              aria-label="Filter exams by jurisdiction"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E5EAF0] bg-[#FAFBFC] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All exams' },
                  { id: 'central', label: 'Central Govt' },
                  { id: 'state', label: 'State Govt' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    category === tab.id
                      ? 'bg-white text-[#142B4A] shadow-xs'
                      : 'text-[#64748B] hover:text-[#202938]'
                  }`}
                  aria-pressed={category === tab.id}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E5EAF0] bg-[#EEF4FF]/60 p-4 text-xs leading-relaxed text-[#202938]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2864DC]" aria-hidden="true" />
            <span>
              <strong>Verification policy:</strong> Recruitment commissions regularly update pixel dimensions, file size caps, and live photo capture rules between advertisements. We never invent requirements—wherever exact specifications vary by notice, we display <em>“Please refer to the latest official recruitment notification.”</em> and link straight to the official portal. FormReady India is an independent platform and is not affiliated with any government department.
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E5EAF0] bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#142B4A]">No matching exams found</p>
            <p className="mt-1 text-sm text-[#64748B]">
              Try clearing your search or switching the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="mt-5 rounded-xl bg-[#142B4A] px-5 py-2 text-sm font-medium text-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((exam) => (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-[0_1px_2px_rgba(20,43,74,0.03)]"
              >
                <div>
                  <p className="text-xs text-[#64748B]">
                    {exam.jurisdiction} · Verified {exam.lastVerifiedDate}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#142B4A]">
                    {exam.fullName}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {exam.shortSummary}
                  </p>
                  <div className="mt-4 border-t border-[#E5EAF0] pt-4">
                    <p className="text-xs text-[#64748B]">Official source</p>
                    <a
                      href={exam.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#2864DC] hover:text-[#1F53BD]"
                    >
                      {exam.officialPortalLabel}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E5EAF0] pt-4">
                  <span className="text-xs text-[#64748B]">
                    {exam.documentChecklist.length} checklist items
                  </span>
                  <Link
                    to={`/exams/${exam.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#142B4A] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1C3A63]"
                  >
                    Open guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
