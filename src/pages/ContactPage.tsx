import { CheckCircle2, Info } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useToast } from '../components/ToastContext';
import { useSEO } from '../hooks/useSEO';

export function ContactPage() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useSEO({
    title: 'Contact Us – FormReady India',
    description:
      'Report a broken link, suggest an official exam portal update, or share feedback with the FormReady India team.',
    canonicalPath: '/contact',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 15) {
      setError('Please write at least 15 characters describing your question or suggestion.');
      return;
    }
    if (/\d{12}/.test(message.replace(/\s+/g, ''))) {
      setError('For your privacy, please do not include Aadhaar numbers or sensitive ID details.');
      return;
    }

    setError(null);
    setSubmitted(true);
    showToast('Your message has been validated locally.', 'success');
  };

  return (
    <div className="bg-[#FAFBFC]">
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 text-base text-[#64748B]">
            Found an outdated official portal link or have a suggestion for a new document tool? Let us know below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-4 text-xs leading-relaxed text-[#64748B]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2864DC]" aria-hidden="true" />
          <span>
            Please do <strong>not</strong> send photos, signatures, certificates, Aadhaar numbers, or recruitment portal passwords through contact forms. Note: this MVP runs without a backend mail server, so form submissions are validated locally until email transport is configured.
          </span>
        </div>

        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFFAF5] text-[#16845B]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#142B4A]">
                Message validated
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#64748B]">
                Thank you, {name}. Connect your production form endpoint or email relay (for example in Cloudflare Pages Functions) to deliver messages directly to your support inbox.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-6 rounded-xl border border-[#E5EAF0] px-5 py-2 text-sm font-medium text-[#142B4A] transition-colors hover:border-[#142B4A]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#142B4A]">
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#142B4A] focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#142B4A]">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#142B4A] focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#142B4A]">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 text-sm text-[#142B4A] focus:border-[#2864DC] focus:outline-none"
                >
                  <option value="feedback">General feedback or bug report</option>
                  <option value="exam-link">Official exam link update</option>
                  <option value="tool-request">Request a new document tool</option>
                  <option value="pro-inquiry">Future Pro workflow inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#142B4A]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details without including sensitive ID numbers..."
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAF0] px-3.5 py-2.5 text-sm text-[#142B4A] placeholder:text-[#94A3B8] focus:border-[#2864DC] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="rounded-xl bg-[#142B4A] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33]"
              >
                Submit message
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
