# Adnan Oktar | Portfolio

Static Astro 5 portfolio engineered with a monochrome Neo-Brutalist architectural system (`#000000` / `#ffffff` base + Hydrangea Violet `#9B94FF` / `#7A42D4` interactive signal), self-hosted Fontsource typography (`Archivo`, `Public Sans`, `Azeret Mono`), and verified WCAG AA contrast in both Dark and Light themes.

## Live URL

**[adnanoktar.vercel.app](https://adnanoktar.vercel.app)**

## Stack

- **Framework:** Astro 5 (`output: 'static'`, `build.format: 'directory'`) with `<ClientRouter />` View Transitions
- **Type Safety:** Strict TypeScript data layer (`src/data/*.ts`)
- **Typography:** Self-hosted `@fontsource/archivo`, `@fontsource/public-sans`, `@fontsource/azeret-mono`
- **Media Optimization:** `astro:assets` `<Image />` powered by Sharp (`src/assets/`) + GitHub Issues CDN / EF SET CDN for external verification scans
- **Deployment:** Vercel static directory build with `vercel.json` HTTP `308` legacy `.html` redirects

## Site Architecture

- `/` (`Home`): Identity hero, 50px flush CTA baseline (`VIEW PROJECTS`, `VIEW CV`, LinkedIn, GitHub, Email), portrait cutout Easter egg, and Selected Production Systems lead showcase.
- `/profile/`: Academic dossier (D4 Applied Data Science at PENS, GPA 3.63), 4 technical expertise clusters, leadership and competition highlights, and clickable language credentials (`EF SET | C2`, `PEPT | 450`).
- `/profile/competitions/`: 6 national competition records and 4 accredited certifications with Lightbox zoom and direct online verification links.
- `/profile/organization/`: 7 official organizational and committee records.
- `/profile/certificates/<slug>/`: All 18 dedicated multi-page credential views with Lightbox zoom, official IDs / SK numbers, and issuer verification links.
- `/project/` & `/project/<slug>/`: Deep-dive technical case studies for `REGOKEMON`, `Web-ISPU`, `ELYSIA`, and `VibePlay` featuring architecture pipeline diagrams, empirical benchmark tables, Lightbox galleries, and explicit teammate ownership attribution.
- `/cv/`: High-DPI preview and downloadable 1-page A4 ATS CV (`public/docs/Curriculum_Vitae.pdf`).
- `/persona/`: Off-duty logs (`CULTURE FIT`, keyboard-accessible Spotify `AUDIO LOGS`, interactive 6-axis `RadarChart`, `Letterboxd Top 4`, `Backloggd Top 4`).

## Local Development

```sh
pnpm install
pnpm run dev
pnpm exec astro check
pnpm run build
pnpm run preview
```
