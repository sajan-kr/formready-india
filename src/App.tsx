import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageProvider } from './components/LanguageContext';
import { LoadingSpinner } from './components/LoadingSpinner';
import { PendingFileProvider } from './components/PendingFileContext';
import { ToastProvider } from './components/ToastContext';
import { MainLayout } from './layouts/MainLayout';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const AllToolsPage = lazy(() =>
  import('./pages/AllToolsPage').then((m) => ({ default: m.AllToolsPage }))
);
const PhotoResizerPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.PhotoResizerPage }))
);
const SignatureResizerPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.SignatureResizerPage }))
);
const ImageCompressorPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.ImageCompressorPage }))
);
const ImageConverterPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.ImageConverterPage }))
);
const PdfCompressorPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.PdfCompressorPage }))
);
const PdfMergerPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.PdfMergerPage }))
);
const PdfSplitterPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.PdfSplitterPage }))
);
const ImageToPdfPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.ImageToPdfPage }))
);
const DocumentChecklistPage = lazy(() =>
  import('./pages/ToolRoutePages').then((m) => ({ default: m.DocumentChecklistPage }))
);
const ExamRequirementsPage = lazy(() =>
  import('./pages/ExamRequirementsPage').then((m) => ({ default: m.ExamRequirementsPage }))
);
const ExamDetailPage = lazy(() =>
  import('./pages/ExamDetailPage').then((m) => ({ default: m.ExamDetailPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsPage }))
);
const DisclaimerPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.DisclaimerPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ToastProvider>
          <PendingFileProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Suspense fallback={<LoadingSpinner label="Loading page..." />}>
                <Routes>
                  <Route element={<MainLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="tools" element={<AllToolsPage />} />
                    <Route path="tools/photo-resizer" element={<PhotoResizerPage />} />
                    <Route path="tools/signature-resizer" element={<SignatureResizerPage />} />
                    <Route path="tools/image-compressor" element={<ImageCompressorPage />} />
                    <Route path="tools/image-converter" element={<ImageConverterPage />} />
                    <Route path="tools/pdf-compressor" element={<PdfCompressorPage />} />
                    <Route path="tools/pdf-merger" element={<PdfMergerPage />} />
                    <Route path="tools/pdf-splitter" element={<PdfSplitterPage />} />
                    <Route path="tools/image-to-pdf" element={<ImageToPdfPage />} />
                    <Route path="tools/document-checklist" element={<DocumentChecklistPage />} />
                    <Route path="exams" element={<ExamRequirementsPage />} />
                    <Route path="exams/:slug" element={<ExamDetailPage />} />
                    <Route path="faq" element={<FaqPage />} />
                    <Route path="pricing" element={<PricingPage />} />
                    <Route path="about" element={<AboutPage />} />
                    <Route path="contact" element={<ContactPage />} />
                    <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="terms" element={<TermsPage />} />
                    <Route path="disclaimer" element={<DisclaimerPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>
                </Routes>
              </Suspense>
            </BrowserRouter>
          </PendingFileProvider>
        </ToastProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
