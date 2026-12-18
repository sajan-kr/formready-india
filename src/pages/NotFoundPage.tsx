import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export function NotFoundPage() {
  useSEO({
    title: 'Page Not Found (404) – FormReady India',
    description: 'The page you requested could not be found on FormReady India.',
  });

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-mono text-sm font-medium text-[#2864DC] tabular-nums">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B4A]">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
        The link you followed may be outdated or moved. Use the buttons below to return home or open our free document tools.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33]"
        >
          Back to Home
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-white px-5 py-2.5 text-sm font-medium text-[#142B4A] transition-colors hover:border-[#142B4A]"
        >
          Browse Tools
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
