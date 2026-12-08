# Sai Mukhesh Maamidala — Data Engineer & Full-Stack Developer Portfolio

Personal portfolio website built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS**, styled in a **minimalist high-contrast monochrome** design system (Light Mode default with Dark Mode toggle) featuring:

- **Header Tab Navigation:** Dedicated `Home`, `Skills`, `Experience`, `Projects`, `Credentials`, and `Contact` views synced with URL hashes.
- **Architectural Home:** Full-viewport architectural sections with scroll-triggered reveals, scroll progress bar, and desktop section rail.
- **Technical Capabilities (`Skills`):** Filterable and searchable matrix across **Data Engineering & Lakehouse** (`Databricks`, `PySpark`, `Delta Lake`, `Unity Catalog`, `Snowflake`, `AWS`, `Azure`) and **Full-Stack Web Development** (`React`, `Next.js`, `TypeScript`, `Tailwind CSS`, `Node.js`, `FastAPI`, `Spring Boot`, `PostgreSQL`, `MongoDB`, `Redis`, `Docker`), with Ledger/Compact Grid view switching.
- **Case Studies (`Projects`) & Experience:** Category-filterable architecture flows (`TMNSA Insurance`, `KMATI Accelerator – Snowflake to Databricks`, `IBM DataStage to Databricks Migration`, `Unity Catalog Migration`, and `Portfolio Platform & Client NLP Assistant`) plus role timeline.
- **Resume / CV Access:** Direct Google Drive Resume / CV links across navigation, hero, contact, and assistant responses.
- **Verified Credentials (`Credentials`):** Tier-filterable Databricks certifications with credential IDs and verification links.
- **Freelance & Contact (`Contact`) + AI Assistant:** Freelance engagement scope, Google Forms direct response submission (with `mailto:` + clipboard fallback), and a client-side NLP **Portfolio AI Assistant** with word-streaming animations.

## Local Development

```bash
npm install
npm run dev
```

## Google Form Contact Setup

To store visitor Contact form submissions directly in Google Forms:

1. Open [Google Apps Script](https://script.google.com) and create a new project.
2. Paste [scripts/create-contact-google-form.gs](scripts/create-contact-google-form.gs) and run `createPortfolioContactForm`.
3. Copy the logged `formResponse` URL and `entry.<id>` mappings either into `GOOGLE_FORM_CONFIG` in [src/data/portfolio.ts](src/data/portfolio.ts) or as environment / GitHub Actions variables:
   - `VITE_GOOGLE_FORM_URL`
   - `VITE_GOOGLE_FORM_ENTRY_NAME`
   - `VITE_GOOGLE_FORM_ENTRY_EMAIL`
   - `VITE_GOOGLE_FORM_ENTRY_SUBJECT`
   - `VITE_GOOGLE_FORM_ENTRY_MESSAGE`

## Type Check, Lint, Tests & Production Build

```bash
npm run lint
npm run lint:eslint
npm test
npm run build
```

Production static assets are emitted to `dist/`, ready to deploy on Vercel, Netlify, Cloudflare Pages, or GitHub Pages.
