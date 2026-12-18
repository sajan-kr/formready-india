# FormReady India

**Get Your Documents Ready. Apply With Confidence.**

FormReady India is an independent, privacy-first, browser-based document preparation platform built for Indian students, job applicants, and government exam candidates (SSC, UPSC, Railway/RRB, HSSC, and Punjab Government recruitment). All file processing runs directly inside the user's browser—photos, signatures, and PDF certificates are not uploaded to external servers by these tools.

## Implemented Features

- **Passport Photo Resizer (`/tools/photo-resizer`)**: Supports JPG, JPEG, PNG, and WebP. Resize by pixel width/height, lock/unlock aspect ratio, convert output formats, adjust export quality, preview side by side, and download.
- **Signature Resizer (`/tools/signature-resizer`)**: Resize scanned signatures, optional threshold-based white paper background cleanup (with transparent PNG option), optional ink contrast enhancement, compression, preview, and download.
- **Image Compressor (`/tools/image-compressor`)**: Powered by `browser-image-compression`. Quality slider, optional max dimension cap, format conversion, exact before/after size comparison, percentage saved, preview, and download.
- **Image Format Converter (`/tools/image-converter`)**: Convert between JPG, PNG, and WebP with quality slider, background fill color for transparent images converted to JPG, size comparison, preview, and download.
- **PDF Compressor (`/tools/pdf-compressor`)**: Powered by `pdf-lib`. Lossless structural optimization and optional metadata stripping with honest reporting when scanned PDFs cannot be shrunk further.
- **PDF Merger (`/tools/pdf-merger`)**: Combine multiple PDFs, view page counts, reorder with drag-and-drop or arrow buttons, remove files, merge locally, and download.
- **PDF Splitter (`/tools/pdf-splitter`)**: Detect page count, validate comma-separated ranges (`1-2, 3, 4-5`), export individual PDFs or download all as a ZIP archive via `JSZip`.
- **Image to PDF (`/tools/image-to-pdf`)**: Combine multiple JPG, PNG, or WebP images into a single PDF with drag-and-drop ordering, A4 / Letter / Fit-to-image page sizing, orientation (Auto / Portrait / Landscape), and margin controls.
- **Document Checklist (`/tools/document-checklist`)**: Bilingual interactive checklist saved in `localStorage` with completion percentage, printable layout (`window.print()`), quick tool links, custom reminder items, and a safeguard warning against entering Aadhaar numbers.
- **Exam Requirements Center (`/exams` & `/exams/:slug`)**: Searchable, category-filtered directory for SSC, UPSC, Railway, HSSC, and Punjab Government recruitment linking strictly to verified official government domains.
- **Dedicated FAQ Page (`/faq`)**: Category-filtered bilingual FAQ page with `FAQPage` JSON-LD structured data.
- **Bilingual Support**: English and Hindi (`हिंदी`) switcher covering navigation, homepage sections, FAQs, and the checklist.
- **SEO & Accessibility**: Dynamic titles, meta descriptions, Open Graph tags, canonical URLs, Schema.org JSON-LD (`WebApplication` & `FAQPage`), `robots.txt`, `sitemap.xml`, lazy-loaded routes, semantic HTML, and custom 404 page.
- **Legal & Pricing**: Pricing UI (with checkout intentionally disabled until real merchant credentials and server-side verification are configured), About, Contact (client-side validated), Privacy Policy, Terms of Service, and Disclaimer.

## Tech Stack

- React 19, Vite, TypeScript
- Tailwind CSS v4
- React Router v7
- Lucide React
- `browser-image-compression`, `pdf-lib`, `jszip`, `react-dropzone`

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## GitHub Deployment

1. Initialize Git and push to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial FormReady India MVP"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

## Cloudflare Pages Deployment

1. Sign in to the Cloudflare Dashboard and go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your GitHub repository.
3. Configure build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. The included `public/_redirects` file (`/* /index.html 200`) automatically handles client-side React Router routes.
5. After attaching your production domain, update the base URL inside `public/sitemap.xml` and `public/robots.txt`.

## Known Limitations (Honest MVP Scope)

- **PDF Compressor**: Uses lossless client-side object stream optimization and metadata stripping. It does not re-encode embedded raster images inside scanned PDFs.
- **Signature Background Cleaner**: Uses perceptual brightness thresholding best suited for dark ink on evenly lit white paper—not complex or heavily shadowed photos.
- **Contact Form**: Validates inputs locally; connect a backend endpoint or serverless mail function (e.g., Cloudflare Pages Functions) to deliver emails in production.
- **Payments / Pro Plan**: Checkout is intentionally disabled until real payment gateway credentials and server-side verification are configured.
- **Exam Requirements**: Exact pixel sizes and KB limits change per recruitment cycle, so fields that vary by notice explicitly instruct applicants to verify the active official notification.
