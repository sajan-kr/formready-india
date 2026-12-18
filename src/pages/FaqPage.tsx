import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../components/LanguageContext';
import { FAQS } from '../data/faqs';
import type { FaqItem } from '../data/types';
import { useSEO } from '../hooks/useSEO';

type FaqFilter = 'all' | FaqItem['category'];

export function FaqPage() {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<FaqFilter>('all');
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  useSEO({
    title: 'Frequently Asked Questions – FormReady India',
    description:
      'Answers to common questions about FormReady India privacy, local browser file processing, PDF optimization, signature cleanup, and exam requirements.',
    canonicalPath: '/faq',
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

  const filtered = filter === 'all' ? FAQS : FAQS.filter((item) => item.category === filter);

  return (
    <div className="bg-[#FAFBFC]">
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base text-[#64748B]">
            Honest, straightforward answers about how FormReady India handles your documents and exam information.
          </p>

          <div
            role="group"
            aria-label="Filter FAQs by category"
            className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5EAF0] bg-[#FAFBFC] p-1"
          >
            {(
              [
                { id: 'all', label: 'All questions' },
                { id: 'privacy', label: 'Privacy' },
                { id: 'tools', label: 'Tools' },
                { id: 'exams', label: 'Exams' },
                { id: 'general', label: 'General' },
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
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="divide-y divide-[#E5EAF0] rounded-2xl border border-[#E5EAF0] bg-white px-6">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-page-${item.id}`}
                >
                  <span className="font-display text-base font-semibold text-[#202938]">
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
                  <p
                    id={`faq-page-${item.id}`}
                    className="pb-5 pr-8 text-sm leading-relaxed text-[#64748B]"
                  >
                    {item.answer[language]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-[#E5EAF0] bg-white p-6 text-center">
          <p className="text-sm font-semibold text-[#142B4A]">Still have a question?</p>
          <p className="mt-1 text-xs text-[#64748B]">
            Share feedback or report an outdated official exam link through our contact page.
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1C3A63]"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
