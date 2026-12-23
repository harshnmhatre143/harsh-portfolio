# Harsh Mhatre — Portfolio

Personal portfolio built with **Next.js (App Router)**, **React**, **Tailwind CSS**, **Framer Motion**, and **Lenis**, featuring an 89-frame scroll-triggered canvas sequence, filterable full-stack projects, architecture modals, and reduced-motion support.

## Highlights
- **Scrollytelling Canvas (`ScrollyCanvas.tsx` + `Overlay.tsx`):** High-DPI frame rendering with smooth scroll interpolation and automatic fallback for `prefers-reduced-motion`.
- **Projects Showcase (`Projects.tsx`):** Stack filtering (`All`, `MERN`, `Next.js`), architecture modal with `Escape` and scroll lock, and repository/live links.
- **Skills, Journey & Contact (`AboutSection.tsx`):** Filterable tech stack, education, certifications, resume download/preview (`/Harsh_Mhatre_Resume.pdf`), one-click email copy, and mail-app inquiry form.
- **SEO & Edge Assets:** Metadata, Open Graph & Twitter cards, `Person` JSON-LD, `sitemap.xml`, `robots.txt`, dynamic Edge `icon` and `opengraph-image`, plus `error.tsx` and `not-found.tsx`.

## Local Development
```bash
npm install
npm run dev
npm run lint
npm run build