import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from './LanguageContext';

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-[#142B4A] ${
      isActive ? 'text-[#2864DC]' : 'text-[#64748B]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#E5EAF0] bg-white/95 backdrop-blur transition-all ${
        scrolled ? 'shadow-[0_1px_3px_rgba(20,43,74,0.06)]' : ''
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all sm:px-6 lg:px-8 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        <Link
          to="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2864DC]"
          aria-label="FormReady India Home"
        >
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/tools" className={navLinkClass}>
            {t.nav.allTools}
          </NavLink>
          <NavLink to="/exams" className={navLinkClass}>
            {t.nav.exams}
          </NavLink>
          <Link
            to="/#how-it-works"
            className="text-sm font-medium whitespace-nowrap shrink-0 text-[#64748B] transition-colors hover:text-[#142B4A]"
          >
            {t.nav.howItWorks}
          </Link>
          <NavLink to="/about" className={navLinkClass}>
            {t.nav.about}
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 shrink-0 lg:flex">
          <div
            role="group"
            aria-label="Language selection"
            className="flex items-center rounded-lg border border-[#E5EAF0] bg-[#FAFBFC] p-0.5 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap shrink-0 transition-colors ${
                language === 'en'
                  ? 'bg-white text-[#142B4A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#202938]'
              }`}
              aria-pressed={language === 'en'}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap shrink-0 transition-colors ${
                language === 'hi'
                  ? 'bg-white text-[#142B4A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#202938]'
              }`}
              aria-pressed={language === 'hi'}
            >
              हिंदी
            </button>
          </div>

          <Link
            to="/tools"
            className="rounded-xl bg-[#142B4A] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1C3A63]"
          >
            {t.nav.exploreTools}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF0] text-[#202938] transition-colors hover:bg-[#FAFBFC] lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-[#E5EAF0] bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
            {[
              { to: '/', label: t.nav.home, end: true },
              { to: '/tools', label: t.nav.allTools },
              { to: '/exams', label: t.nav.exams },
              { to: '/about', label: t.nav.about },
              { to: '/faq', label: 'FAQ' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[#EEF4FF] text-[#2864DC]'
                      : 'text-[#202938] hover:bg-[#FAFBFC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/#how-it-works"
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#202938] hover:bg-[#FAFBFC]"
            >
              {t.nav.howItWorks}
            </Link>

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#E5EAF0] pt-3">
              <div
                role="group"
                aria-label="Language selection"
                className="flex items-center rounded-lg border border-[#E5EAF0] bg-[#FAFBFC] p-0.5 text-xs font-medium"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  className={`rounded-md px-3 py-1.5 transition-colors ${
                    language === 'en' ? 'bg-white text-[#142B4A] shadow-xs' : 'text-[#64748B]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  aria-pressed={language === 'hi'}
                  className={`rounded-md px-3 py-1.5 transition-colors ${
                    language === 'hi' ? 'bg-white text-[#142B4A] shadow-xs' : 'text-[#64748B]'
                  }`}
                >
                  हिंदी
                </button>
              </div>

              <Link
                to="/tools"
                className="flex-1 rounded-xl bg-[#142B4A] px-4 py-2.5 text-center text-sm font-medium text-white"
              >
                {t.nav.exploreTools}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
