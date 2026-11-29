# Personal CV – Igor V.

Fast static CV and engineering portfolio featuring an interactive mesh background, project filtering, and print-ready PDF export.

Live: [https://cv.vilghelm.eu](https://cv.vilghelm.eu/) or [https://cv.nextjs.lt/](https://cv.nextjs.lt/)

## 🛠 Features

- **Modern & Fast:** Built with Astro, React, and Tailwind CSS for instant loading and 100% static delivery.
- **Interactive Mesh Background:** Hardware-friendly desktop HTML5 Canvas topology mesh (disabled on mobile phones and `prefers-reduced-motion`).
- **Embedded PDF Viewer & Download:** View the original resume full-screen in the browser or download it directly.
- **Dark & Light Mode:** Smooth theme switcher with local storage persistence and zero-flicker initial load.
- **Interactive Projects Showcase:** Real-time search and domain filtering (AI & LLM, Mobile, High-Load, Enterprise).
- **Print-Ready Formatting:** Dedicated `/print` A4 layout and automated Chrome CDP PDF generation via `npm run build:pdf`.
- **Single Source of Truth:** All content is managed in a single typed configuration file.

## 💻 Tech Stack

- **Framework:** Astro 7
- **UI Islands:** React 19
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide Icons

## 📁 Repository Structure

- `src/data/cv.ts` – Central typed data model containing all experience, projects, skills, and contacts.
- `src/components/` – Reusable Astro components (`SmartGridBg`, `Navbar`, `Footer`) and interactive React islands.
- `src/pages/` – Website routes (`/`, `/cv`, `/projects`, `/contact`, `/pdf`, `/print`).
- `public/` – Static assets (`avatar.jpg`, `cv.pdf`, `favicon.svg`, `robots.txt`, `sitemap.xml`).
- `docs/` – Local production build output (git-ignored, deployed to Cloudflare Pages).

## 🚀 Development & Deployment

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build for production (outputs to docs/)
npm run build

# Build static site and regenerate PDF into docs/ and public/
npm run build:pdf

# Build and deploy docs/ to Cloudflare Pages
npm run deploy
```

Hosted on **Cloudflare Pages**. Production builds (`docs/`, git-ignored) are generated and published via Wrangler using `npm run deploy`.
