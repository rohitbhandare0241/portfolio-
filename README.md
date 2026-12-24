# Rohit Bhandare — Data Analyst & Aspiring Data Scientist Portfolio

A modern, responsive personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**. Ready to deploy on **Vercel** or **Netlify**.

## Features

- Dark obsidian-navy theme with electric blue and violet accents, subtle glassmorphism, and smooth scroll-reveal motion.
- Real profile photo, verified resume PDF download, and verified project screenshots (`bank-transaction.png`, `superstore-sales.png`).
- Interactive **Manufacturing Downtime Analytics** data preview built strictly from verified report figures (`Manufacturing_Insights_Report.docx`).
- Filterable project showcase (`All`, `SQL & MySQL`, `Power BI`, `Python & ML`, `Operations`) with detailed case-study modals.
- Verified **Certifications** section with high-res certificate lightbox previews and one-click verification code copy.
- **Greateway Software Pvt. Ltd.** experience & **Fusion Institute** training timeline, categorized skills (no fabricated percentages), and **Shivaji University** education timeline.
- Validated contact form with instant mailto fallback and optional **Formspree** direct submission.
- SEO metadata, Open Graph tags, `vercel.json`, and `netlify.toml` included.

## Project Structure

```text
├── public/
│   └── assets/
│       ├── certificates/   # cisco-cert.png, deloitte-cert.png
│       ├── images/         # rohit-profile.jpg, bank-transaction.png, superstore-sales.png
│       └── resume/         # Rohit_Bhandare_Resume.pdf
├── src/
│   ├── components/         # Navbar, Hero, About, Experience, Skills, Projects, etc.
│   ├── data/
│   │   └── portfolioData.js  # Single source of truth for all text, links, and images
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── netlify.toml
├── package.json
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Local Setup

Requires **Node.js 18+ (LTS)**.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Easy Customization

Open `src/data/portfolioData.js` to update:

1. **Social & Contact Links**: `PROFILE.email`, `PROFILE.phone`, `PROFILE.github`, `PROFILE.linkedin`.
2. **Project Links & Screenshots**: Fill in `githubUrl`, `liveUrl`, and replace placeholder images by dropping screenshots into `public/assets/images/` and setting `visualType: 'image'` and `image: '/assets/images/<file>.png'`.
3. **Certificate Verification Links**: Paste your online verification URLs into `verifyUrl`.
4. **Contact Form (Formspree)**:
   - Create a free form at [formspree.io](https://formspree.io).
   - Copy your form endpoint (`https://formspree.io/f/xxxxxxx`).
   - Paste it into `PROFILE.formspreeEndpoint` in `src/data/portfolioData.js`.
   - When left empty, the form validates inputs and opens a pre-filled `mailto:` draft.
5. **Resume Replacement**: Overwrite `public/assets/resume/Rohit_Bhandare_Resume.pdf` with your updated PDF.

## Deployment

### Vercel (Recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`). `vercel.json` is already included.
4. Click **Deploy**.

### Netlify
1. Push this repository to GitHub.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
3. Build settings are pre-configured via `netlify.toml` (`npm run build`, publish directory `dist`).
4. Click **Deploy site**.
