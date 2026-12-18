import { useSEO } from '../hooks/useSEO';

function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white">
      <section className="border-b border-[#E5EAF0] bg-[#FAFBFC]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-xs text-[#64748B]">Last updated: {updated}</p>
        </div>
      </section>
      <article className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-sm leading-relaxed text-[#202938] sm:px-6 sm:text-[15px] lg:px-8">
        {children}
      </article>
    </div>
  );
}

export function PrivacyPolicyPage() {
  useSEO({
    title: 'Privacy Policy – FormReady India',
    description:
      'Read how FormReady India handles files locally in your browser without storing documents, Aadhaar numbers, or personal images.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <LegalShell title="Privacy Policy" updated="December 2026">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          1. Local Browser Processing
        </h2>
        <p>
          All document preparation tools on FormReady India—Photo Resizer, Signature Resizer, Image Compressor, Image Converter, PDF Compressor, PDF Merger, PDF Splitter, Image to PDF, and Document Checklist—run locally inside your web browser using client-side APIs and libraries. Uploaded photos, signatures, and PDF documents are not transmitted to or stored on FormReady India servers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          2. Local Browser Storage
        </h2>
        <p>
          We use your browser’s <code>localStorage</code> strictly to remember your language preference (English or Hindi) and your interactive Document Checklist progress. You may clear this data anytime using the “Reset progress” button or your browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          3. Sensitive Identity Data
        </h2>
        <p>
          FormReady India does not request, collect, or store Aadhaar numbers, PAN details, passwords, or recruitment login credentials. Please do not type sensitive identity numbers into custom checklist reminders or contact messages.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          4. External Official Links
        </h2>
        <p>
          Our exam requirement guides link to official government websites (such as <code>ssc.gov.in</code>, <code>upsc.gov.in</code>, <code>rrbapply.gov.in</code>, <code>hssc.gov.in</code>, <code>sssb.punjab.gov.in</code>, and <code>ppsc.gov.in</code>). Those sites operate under their own privacy policies and terms.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          5. Logging & Security
        </h2>
        <p>
          We do not log the contents of user documents. When future server-side features are introduced, this policy will be updated clearly to identify which files leave the browser, strict upload limits, and automatic deletion rules.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  useSEO({
    title: 'Terms & Conditions – FormReady India',
    description:
      'Terms and conditions governing use of FormReady India browser-based document utilities and exam requirement guides.',
    canonicalPath: '/terms',
  });

  return (
    <LegalShell title="Terms & Conditions" updated="December 2026">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          1. Purpose of Service
        </h2>
        <p>
          FormReady India provides self-service browser utilities to resize, compress, merge, and split personal document files, along with links to official Indian recruitment portals. By using this site, you agree to review all output files carefully before submitting them to any application portal.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          2. Applicant Responsibility
        </h2>
        <p>
          Always verify pixel dimensions, file formats, background rules, live capture rules, and size limits directly inside the official recruitment notification before uploading any file. You are responsible for keeping unaltered backups of your original certificates and images.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          3. Acceptable Use
        </h2>
        <p>
          You may only process documents that you own or have explicit permission to handle. You must not use the tools to forge, tamper with, or misrepresent official documents, photographs, signatures, or government certificates.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          4. Service Availability & Changes
        </h2>
        <p>
          Basic tools are currently offered free of charge without warranty of uninterrupted availability. Optional paid features may be introduced separately in the future, and we do not promise that every feature will remain free indefinitely.
        </p>
      </section>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  useSEO({
    title: 'Disclaimer – FormReady India',
    description:
      'Important non-affiliation disclaimer clarifying that FormReady India is an independent utility platform not connected to any government body.',
    canonicalPath: '/disclaimer',
  });

  return (
    <LegalShell title="Disclaimer" updated="December 2026">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          No Government Affiliation
        </h2>
        <p>
          FormReady India is an independent software platform created to help applicants prepare digital document files. FormReady India is <strong>not</strong> affiliated with, authorized by, endorsed by, or officially connected with the Staff Selection Commission (SSC), Union Public Service Commission (UPSC), Railway Recruitment Boards (RRB), Indian Railways, Haryana Staff Selection Commission (HSSC), Punjab Subordinate Services Selection Board (PSSSB), Punjab Public Service Commission (PPSC), or any central or state government department.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          Verify Official Notifications
        </h2>
        <p>
          Recruitment rules, photograph guidelines, signature formats, eligibility criteria, and upload size limits change frequently between advertisements and corrigenda. Where exact requirements vary or are unavailable, we explicitly advise checking the official notification on the respective government portal.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-semibold text-[#142B4A]">
          Tool Limitations
        </h2>
        <p>
          Browser-based PDF optimization improves internal PDF structure losslessly and may not shrink scanned image PDFs further. Threshold-based signature background cleanup is designed for simple dark ink on plain white paper and may not work cleanly on shadowed or complex backgrounds.
        </p>
      </section>
    </LegalShell>
  );
}
