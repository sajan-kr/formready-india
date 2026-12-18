import { Check, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export function PricingPage() {
  useSEO({
    title: 'Pricing & Plans – FormReady India',
    description:
      'Compare currently available free document tools and planned future batch preparation features on FormReady India.',
    canonicalPath: '/pricing',
  });

  return (
    <div className="bg-[#FAFBFC]">
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
            Simple plans for document preparation
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#64748B]">
            All basic single-file tools are currently available at no cost. Optional workflow tools for frequent applicants and cyber cafés are planned for a future release.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5EAF0] bg-white p-8">
            <div>
              <p className="text-xs font-semibold text-[#2864DC]">Available now · Individual applicants</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#142B4A]">Free Basic</h2>
              <p className="mt-3 font-display text-3xl font-bold text-[#142B4A] tabular-nums">
                ₹0
                <span className="ml-1.5 text-sm font-normal text-[#64748B]">currently free</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Everything an individual candidate needs to prepare photos, signatures, and PDF documents locally in the browser.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#202938]">
                {[
                  'Photo resizing, compression, and format conversion',
                  'Signature resizing with threshold background cleanup',
                  'Image-to-PDF builder with page ordering',
                  'PDF optimization, merge, and page splitting',
                  'Interactive local document checklist',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2864DC]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/tools"
              className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-[#142B4A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33]"
            >
              Start using free tools
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E5EAF0] bg-white p-8">
            <div>
              <p className="text-xs font-semibold text-[#64748B]">Planned · Cyber cafés & coaching centers</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#142B4A]">Pro Workflow</h2>
              <p className="mt-3 font-display text-2xl font-bold text-[#64748B]">
                Pricing to be announced
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Optional productivity features designed for operators handling dozens of student applications per day.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#64748B]">
                {[
                  'Batch photo & signature resizing queues',
                  'Bulk document preparation kits with custom presets',
                  'Advanced multi-format export bundles',
                  'Saved non-sensitive layout presets',
                  'Dedicated workflow support',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              disabled
              className="mt-8 inline-flex w-full cursor-not-allowed items-center justify-center rounded-xl border border-[#E5EAF0] bg-[#FAFBFC] px-5 py-3 text-sm font-medium text-[#64748B]"
            >
              Not open for checkout yet
            </button>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-5 text-xs leading-relaxed text-[#64748B]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2864DC]" aria-hidden="true" />
          <span>
            Online billing is intentionally disabled in this MVP release. Paid subscriptions will only be enabled after verified merchant credentials and server-side payment verification are configured. Feature availability and pricing may change as the platform evolves.
          </span>
        </div>
      </section>
    </div>
  );
}
