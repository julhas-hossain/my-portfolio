# Md. Julhas Hossain — Engineering Portfolio

Personal portfolio website of **Md. Julhas Hossain**, showcasing verified work across **IoT, Embedded Systems, and Robotics**.

**Live site:** [julhashossain.com](https://julhashossain.com/)

## Highlights

- **Light-first design system with dark mode:** Clean neutral typography (`Inter` and `JetBrains Mono`), high-contrast WCAG AA palette tokens, and an optional persistent dark theme synchronized with `<meta name="color-scheme">`.
- **Static prerendering & SEO:** Vite + React 19 with build-time static prerendering (`scripts/prerender.mjs`) producing crawlable HTML, per-route `<title>`, `<meta description>`, canonical links, Open Graph/Twitter metadata, `sitemap.xml`, `robots.txt`, and JSON-LD (`Person`, `ProfilePage`, `WebSite`, `CreativeWork`).
- **Centralized content:** All biography, education, experience (including Indicium Dynamics), 13 engineering projects, skills, publications, awards, and teaching records live in `src/data/portfolio.js`.
- **Dedicated project case pages:** Every project renders at `/projects/<slug>/` with precision architecture schematics and verified technical notes.
- **Resume integration:** Direct PDF download and native `<dialog>` preview backed by `public/Md_Julhas_Hossain_CV.pdf`.

## Project Structure

```text
├── public/
│   ├── Md_Julhas_Hossain_CV.pdf   # Resume PDF asset
│   ├── images/hero-hardware.*     # Optimized hero hardware plate (WebP + JPEG)
│   ├── julhas.*                   # Portrait (WebP + JPEG)
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── prerender.mjs              # Build-time static route & sitemap generator
├── src/
│   ├── components/                # Modular UI sections, schematics, and dialogs
│   ├── data/portfolio.js          # Centralized verified portfolio content
│   ├── hooks/                     # Theme and History API routing hooks
│   ├── App.jsx
│   ├── entry-server.jsx           # SSR entry for build-time prerendering
│   ├── index.css                  # Design tokens, color-scheme, motion, dialog rules
│   └── main.jsx                   # Client hydration entry
└── index.html
```

## Updating Content

- **Experience, Projects, Skills, Publications:** Edit `src/data/portfolio.js`.
- **Resume PDF:** Replace `public/Md_Julhas_Hossain_CV.pdf` (keep the same filename or update `SITE.resumePath` and `SITE.resumeDownloadName` in `src/data/portfolio.js`).

## Local Development & Production Build

```bash
# Install dependencies
npm ci

# Start local dev server
npm run dev

# Lint codebase
npm run lint

# Build production bundle + prerender all static routes + generate sitemap.xml
npm run build

# Preview production static output locally
npm run preview
```

## Deployment

Deploy the generated `dist/` directory to any static host (Vercel, Netlify, Cloudflare Pages, or GitHub Pages). Because `npm run build` prerenders `dist/index.html`, `dist/projects/<slug>/index.html`, and `dist/404.html`, all homepage and project detail URLs serve valid static HTML with HTTP 200 directly.
