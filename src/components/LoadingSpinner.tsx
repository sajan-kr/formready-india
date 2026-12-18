import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3 px-4 py-16 text-[#64748B]"
    >
      <Loader2 className="h-6 w-6 animate-spin text-[#2864DC]" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
