import { Link } from 'react-router-dom';
import { EXAM_REQUIREMENTS } from '../data/exams';
import { TOOLS } from '../data/tools';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from './LanguageContext';

export function Footer() {
  const { language, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5EAF0] bg-[#142B4A] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="mt-3 text-sm font-medium text-white">{t.footer.tagline}</p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-300">
              {t.footer.description}
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-300">
              {t.footer.disclaimer}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Document Tools</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TOOLS.filter((tool) => tool.isPublished).map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {tool.name[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Exam Resources</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/exams" className="text-slate-300 transition-colors hover:text-white">
                  Exam Center
                </Link>
              </li>
              {EXAM_REQUIREMENTS.map((exam) => (
                <li key={exam.id}>
                  <Link
                    to={`/exams/${exam.slug}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {exam.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-slate-300 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-slate-300 transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-slate-300 transition-colors hover:text-white">
                  Plans
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Privacy & Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/privacy-policy" className="text-slate-300 transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-slate-300 transition-colors hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-slate-300 transition-colors hover:text-white">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
          <p>Independent utility · Processed locally in your browser</p>
        </div>
      </div>
    </footer>
  );
}
