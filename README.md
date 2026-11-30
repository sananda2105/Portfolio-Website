# Sananda Sengupta — River Portfolio

A personal UX / interaction design portfolio built with **Next.js (App Router, static export)**, **MDX**, **Three.js (`@react-three/fiber`)**, and **WebGL**, structured around a continuous scroll down a Bengal river.

## Project Structure

```text
PortfolioWebsite/
├── package.json
├── next.config.mjs                 # Static export (output: 'export') + @next/mdx
├── tsconfig.json
├── docs/
│   └── River Portfolio — Product Requirements.md
├── public/
│   └── assets/
│       ├── river/                  # Core river & creature assets (lotus, fish4, river-tex, tiger-swim)
│       ├── work/                   # Case study thumbnails and project media (smp/)
│       └── archive/
│           ├── art/                # Artworks shown in Archive -> Art
│           └── photo/              # Jaipur photography series shown in Archive -> Photography
└── src/
    ├── mdx-components.tsx
    ├── data/
    │   └── portfolio.ts            # Case study cards, process steps, archive art & photos
    ├── components/
    │   ├── WaterCanvas.tsx         # Persistent Three.js/WebGL caustics + cursor/tap ripple shader
    │   ├── HomeClient.tsx          # Loader, Bengali name-decode, river spline, lotus WebGL, fish, tiger, audio, archive
    │   └── CaseStudyShell.tsx      # Case study nav, progress rail, scroll reveal, sticky-note interactions
    └── app/
        ├── layout.tsx              # Root layout, Google Fonts, metadata
        ├── globals.css             # Homepage & Archive styles
        ├── page.tsx                # Homepage route (/)
        └── work/
            └── smp/
                ├── case-study.css  # Case study styles
                └── page.mdx        # "A change that sticks" MDX case study (/work/smp)
```

## Scripts

- `npm run dev` — Start local Next.js development server
- `npm run build` — Build and statically export to `out/`
