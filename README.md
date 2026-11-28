# Dishant Patel — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, `lucide-react`, and `next-themes`.

## Tech Stack
- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion (`prefers-reduced-motion` aware)
- **Icons & Theme**: `lucide-react` & `next-themes` (Light default + Dark toggle)
- **Contact Form**: Web3Forms (client-side submission, no database required)

## Project Structure
- `app/` — App Router layout, page, global styles, generated icons, OG image, `sitemap.ts`, and `robots.ts`
- `components/` — Reusable UI primitives and portfolio sections (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Experience`, `Contact`, `Footer`)
- `data/portfolio.ts` — Single source of truth for all portfolio content
- `lib/` — Shared animation variants and utility helpers
- `public/assets/` — Static assets (`profile.jpg`, optional `Dishant_Patel_Resume.pdf`, and `projects/*.png`)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your values:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
   ```

3. **Optional assets**
   - Place your resume PDF at `public/assets/Dishant_Patel_Resume.pdf`
   - Place project screenshots at `public/assets/projects/serveease.png`, `aqi-dashboard.png`, and `prime-furniture.png`

4. **Run locally**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy (Vercel)
```bash
npm run lint
npm run build
```
Push this repository to GitHub, import it in [Vercel](https://vercel.com/new), and add `NEXT_PUBLIC_WEB3FORMS_KEY` and `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables**.
