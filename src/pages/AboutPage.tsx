import { ArrowRight, Globe, Lock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export function AboutPage() {
  useSEO({
    title: 'About FormReady India – Independent Document Preparation Platform',
    description:
      'Learn why FormReady India builds privacy-first, browser-based document tools for SSC, UPSC, Railway, HSSC, and Punjab government job applicants.',
    canonicalPath: '/about',
  });

  return (
    <div className="bg-white">
      <section className="border-b border-[#E5EAF0] bg-[#FAFBFC]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
            About FormReady India
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
            Applying for government examinations shouldn’t require sketchy ad-heavy websites or uploading personal identity documents to unknown servers. FormReady India makes everyday document preparation straightforward, transparent, and private.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Lock className="h-5 w-5 text-[#2864DC]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-base font-semibold text-[#142B4A]">
              Local-first privacy
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
              Photos, signatures, and certificates are processed right inside your browser so private files remain on your device.
            </p>
          </div>
          <div>
            <ShieldCheck className="h-5 w-5 text-[#2864DC]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-base font-semibold text-[#142B4A]">
              Honest specifications
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
              We never guess or recycle outdated exam rules. Our guides link directly to official portals so you always check the active notice.
            </p>
          </div>
          <div>
            <Globe className="h-5 w-5 text-[#2864DC]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-base font-semibold text-[#142B4A]">
              English & हिन्दी
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
              Core navigation, homepage content, FAQs, and the document checklist support both English and Hindi for wider accessibility.
            </p>
          </div>
        </div>

        <div className="border-t border-[#E5EAF0] pt-10">
          <h2 className="font-display text-xl font-bold text-[#142B4A]">Independence notice</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            FormReady India is an independent technology utility platform. It is not affiliated with, sponsored by, or operated by SSC, UPSC, Indian Railways / RRB, HSSC, PSSSB, PPSC, or any government ministry or recruitment board. Applicants must always submit applications solely through official government portals.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33]"
          >
            Explore tools
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-5 py-2.5 text-sm font-medium text-[#142B4A] transition-colors hover:border-[#142B4A]"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
