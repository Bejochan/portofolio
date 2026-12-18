---
name: Adnan Oktar Portfolio
description: High-contrast monochrome Neo-Brutalist portfolio for Applied AI and Data Systems engineering proof.
colors:
  canvas-dark: "#000000"
  surface-dark: "#0a0a0a"
  elevated-dark: "#111111"
  ink-dark-primary: "#ffffff"
  ink-dark-secondary: "#b8b8b8"
  ink-dark-tertiary: "#8a8a8a"
  accent-dark: "#9B94FF"
  accent-dark-ink: "#000000"
  status-ok-dark: "#27c93f"
  status-err-dark: "#ff6b6b"
  border-dark-subtle: "#666666"
  canvas-light: "#ffffff"
  surface-light: "#f9f9f9"
  elevated-light: "#eeeeee"
  ink-light-primary: "#000000"
  ink-light-secondary: "#525252"
  ink-light-tertiary: "#5e5e5e"
  accent-light: "#7A42D4"
  accent-light-ink: "#ffffff"
  status-ok-light: "#166534"
  status-err-light: "#b91c1c"
  border-light-subtle: "#767676"
typography:
  display:
    fontFamily: "'Archivo', system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "'Archivo', system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Public Sans', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  mono:
    fontFamily: "'Azeret Mono', ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.02em"
rounded:
  none: "0px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  section: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.ink-dark-primary}"
    textColor: "{colors.canvas-dark}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.accent-dark}"
    textColor: "{colors.accent-dark-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dark-primary}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "50px"
  button-outline-hover:
    backgroundColor: "{colors.accent-dark}"
    textColor: "{colors.accent-dark-ink}"
  button-icon-square:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dark-primary}"
    rounded: "{rounded.none}"
    padding: "0"
    height: "50px"
    width: "50px"
  card-surface:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-dark-primary}"
    rounded: "{rounded.none}"
    padding: "1.5rem"
  badge-tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dark-secondary}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "0.25rem 0.65rem"
---

# Design System: Adnan Oktar Portfolio

## Overview

**Creative North Star: "The Architectural Telemetry Sheet"**

Dial: ENERGY 3 / RHYTHM 2 / MOTION 3 (GPU-lightweight)

This interface pairs stark monochrome engineering blueprints with disciplined Hydrangea Violet telemetry cues. Every surface uses crisp right angles (`0px` radius), hard directional offset shadows, and clean typographic contrast so technical specifications, model latencies, and interactive artifacts read like an instrument specification sheet rather than a decorative startup template.

Design decisions follow explicit intent (`R-31`):
- **Palette:** Pure black (`#000000`) and pure white (`#ffffff`) grounds establish uncompromising clarity, while one deliberate Hydrangea Violet accent (`#9B94FF` in Dark Mode, `#7A42D4` in Light Mode) isolates interactive controls, focus states, and active telemetry curves.
- **Typography:** Self-hosted `Archivo` carries architectural display mass, `Public Sans` keeps prose steady at `65-75ch`, and `Azeret Mono` enforces `tabular-nums` alignment for latency, accuracy, and corpus metrics.
- **Layout & Rhythm (`RHYTHM 2`):** Pages alternate between focused asymmetric grids (lead showcase vs supporting cards, 2:1 case study vs sticky metadata sidebar) and calm structural margins so dense engineering proof remains scannable.
- **Motion (`MOTION 3`):** Authored motion centers on the first-visit skippable `#boot-loader` terminal wipe, 4-beat Hero focal entrance (`AO` clip-drop, `H1` baseline unmask, live typewriter subtitle, 50px CTA row cascade, and full-bleed portrait cutout slide + `AO` Hydrangea flash twitch), full-screen `#9B94FF` Hydrangea Violet `ROUTING TO <DEST> //` curtain sweeps over Astro `ClientRouter`, sticky navbar scroll telemetry rail, below-fold architectural rule draws, sequential pipeline stage pulses, and radar polygon bloom, all honoring `prefers-reduced-motion`.

**Key Characteristics:**
- Absolute `0px` structural geometry across buttons, cards, badges, dialogs, and media frames.
- Dual-mode Dark (`#000000` base) and Light (`#ffffff` base) parity with zero dark-mode white flashbangs on hover.
- `-1px -1px 0px` card border-safety shadow preventing high-DPI sub-pixel border disappearance on Windows displays.
- Native HTML `<dialog>` overlays for `[Ctrl+K]` Quick Jump and Lightbox inspection without blocking viewport scroll traps.

## Colors

Monochrome structural planes carry 95% of every screen so the single Hydrangea Violet accent reads as an active hardware signal.

### Primary Accent
- **Hydrangea Signal (`#9B94FF` Dark / `#7A42D4` Light):** Used strictly for primary hover fills, active nav underlines, text selection, radar plot geometry, focus outlines, and lead action emphasis. Always paired with `--accent-ink` (`#000000` on Dark accent, `#ffffff` on Light accent) for `>= 5.9:1` text contrast.

### Neutral Surfaces & Ink (Dark Mode Default)
- **Void Ground (`#000000`):** Page canvas base.
- **Drafting Surface (`#0a0a0a`):** Primary interactive cards and panels.
- **Elevated Control (`#111111`):** Image frames, diagram nodes, table headers, and modal headers.
- **Primary Ink (`#ffffff`):** Headings, primary values, and `2px` structural frames (`18.88:1` on `#111111`).
- **Secondary Ink (`#b8b8b8`):** Body copy, bullet lists, and radar axis captions (`9.52:1` on `#111111`).
- **Tertiary Ink (`#8a8a8a`):** Subtitles, timestamps, and metadata annotations (`5.47:1` on `#111111`).
- **Subtle Boundary (`#666666`):** Hairline internal table dividers and dashed separators (`3.29:1` UI contrast on `#111111`; never used for body text).

### Neutral Surfaces & Ink (Light Mode Parity)
- **Paper Ground (`#ffffff`):** Page canvas base.
- **Gallery Surface (`#f9f9f9`):** Primary cards and panels.
- **Control Surface (`#eeeeee`):** Elevated cells and frame wells.
- **Primary Ink (`#000000`):** Headings, primary values, and `2px` structural frames (`18.10:1` on `#eeeeee`).
- **Secondary Ink (`#525252`):** Body prose and lists (`6.73:1` on `#eeeeee`).
- **Tertiary Ink (`#5e5e5e`):** Captions and timestamps (`5.59:1` on `#eeeeee`).
- **Subtle Boundary (`#767676`):** Hairline dividers (`3.91:1` UI contrast on `#eeeeee`; never used for body text).

### Semantic Verification States
- **Verified Green (`#27c93f` Dark / `#166534` Light):** Pass indicators and verified credential markers (`8.55:1` / `6.15:1` on respective elevated planes).
- **Error Crimson (`#ff6b6b` Dark / `#b91c1c` Light):** Broken CDN fallbacks and empty/error feedback (`6.80:1` / `5.58:1`).

### Named Rules
**The Zero Flashbang Rule.** Interactive hover states on dark cards never invert to `#ffffff`; cards translate slightly and shift their hard offset shadow to `--accent-primary`.
**The Accent Ink Rule.** Text or icons placed inside `--accent-primary` fills always read `--accent-ink`, ensuring AA compliance across both Light and Dark themes.

## Typography

**Display / Body / Mono Fonts:** Self-hosted `@fontsource/archivo` (Display & Headings, weights `400`, `700`), `@fontsource/public-sans` (Body UI, weights `400`, `600`, `700`), and `@fontsource/azeret-mono` (Code, tabular metrics, and technical badges, weights `400`, `500`, `700`). This trio avoids saturated AI defaults while matching sharp geometric Neo-Brutalist engineering discipline.

### Hierarchy
- **Display (`Archivo`, weight 700, `clamp(2.25rem, 6vw, 4rem)`, line-height `1.08`, tracking `-0.02em`):** Hero identity and primary page titles (`text-wrap: balance`).
- **Section Heading (`Archivo`, weight 700, `clamp(1.35rem, 2.5vw, 1.85rem)`, line-height `1.18`, tracking `-0.015em`):** Section dividers (`h2`) with bottom rule separation.
- **Card Heading (`Archivo`, weight 700, `1.2rem` to `1.4rem`, line-height `1.25`):** Project titles, credential headings, and sidebar subheadings (`h3`).
- **Body Copy (`Public Sans`, weight 400, `1rem` / `16px`, line-height `1.62`, measure `45-70ch`):** Narrative summaries and technical descriptions (`text-wrap: pretty`).
- **Telemetry & Mono (`Azeret Mono`, weight 400/700, `0.8125rem` to `0.9rem`, `font-variant-numeric: tabular-nums`):** Latencies, benchmarks, subtitles, credential IDs, and badges.

## Layout

Centered container (`max-width: 1440px`, `padding: 0 clamp(1.25rem, 3vw, 3rem)` desktop, `0 1rem` mobile) paired with full-viewport-width `.section-band` and `.page-header-band` architectural dividers so horizontal rules always run edge-to-edge without mid-screen cutoffs. Organized across three explicit responsive states so tablet and small-laptop screens (`600-1024px`) never inherit squeezed desktop columns or overly wide phone stacks:
- **Narrow (`< 600px`):** Single column stack, compact section padding (`2rem`), `2-up` leisure poster tiles with minimum `44x44px` controls, mobile drawer navigation.
- **Intermediate (`600px - 1024px`):** `2-column` grids for projects, leisure collections, and profile cards; inline responsive metadata rows; generous touch clearance.
- **Wide (`> 1024px`):** Asymmetric `2fr : 1fr` splits for `/cv/`, `/certificates/[slug]`, and case study content (`2/3`) alongside sticky action/attribution sidebars (`1/3`), plus asymmetric lead project showcase (`REGOKEMON` full-width split above `3` sibling proof cards) on `/`.

All CSS grid children enforce `min-width: 0` to prevent long technical tokens or tables from causing horizontal scroll. Vertical spacing keeps generous separation above `h2` sections (`>= 2.5rem`) and tighter coupling (`0.75rem-1rem`) within cards.

## Elevation & Depth

Depth is expressed through crisp tonal steps (`--bg-base` -> `--bg-surface` -> `--bg-elevated`) and sharp `0px`-blur hard directional offset shadows rather than soft ambient elevation:

**Shadow Vocabulary:**
- **Rest Card Shadow (`6px 6px 0px var(--border-strong), -1px -1px 0px var(--border-strong)`):** Standard interactive card elevation with sub-pixel anti-disappearance safety on Windows high-DPI displays.
- **Hover Card Shadow (`9px 9px 0px var(--accent-primary), -1px -1px 0px var(--border-strong)`):** Triggered alongside `translate(-3px, -3px)` on interactive `.card` hover.
- **Compact Tile Shadow (`3px 3px 0px var(--border-strong)`):** Applied to buttons and `Persona` leisure poster tiles (`50px` action row and `aspect-ratio: 2/3` posters).
- **Static Container Shadow (`6px 6px 0px var(--border-strong)`):** Applied to `.card-static` frames containing interactive SVG charts or diagrams (`RadarChart`, `ProjectDiagram`) so hover does not destabilize precision visuals.

## Shapes

- **Zero Radius Policy (`0px`):** Every card, button, badge, dialog, thumbnail frame, and SVG tooltip box enforces `border-radius: 0`. Hierarchy relies on border weight (`2px solid var(--border-strong)` for primary containers vs `1px solid var(--border-subtle)` for inner dividers and tags) instead of rounded pills.
- **Flush Image Frames:** Gallery screenshots and leisure posters fill edge-to-edge inside framed containers (`padding: 0`) separated from captions by a crisp `2px solid var(--border-strong)` bottom border.
- **Delimiter Rule:** Titles, badges, and subtitles use `|` dividers (`Satria Data | Big Data Competition`, `EF SET | C2`) and strictly avoid parentheses `( )` in card chrome.

## Components

- **Navbar (`Navbar.astro`):** Sticky monochrome header (`border-bottom: 2px solid var(--border-strong)`), 4 primary links (`Home`, `Profile`, `Projects`, `Persona`) with active route matching across all 29 routes, `Quick Jump` trigger (`Ctrl+K`), accessible `ThemeToggle` (`44x44px` minimum), and `44x44px` mobile menu drawer button.
- **Buttons (`.btn`, `.btn-primary`, `.btn-outline`, `.btn-icon`):** Sharp rectangular controls (`2px solid var(--border-strong)`, `3px 3px 0px` offset shadow, `min-height: 44px`). On `/` Hero CTA bar, all primary actions and social squares lock to exact `50px` flush baseline alignment (`height: 50px; box-sizing: border-box`, social icons `50px x 50px` with `1.55rem` glyph). Active press shifts `translate(3px, 3px)` to flatten the shadow like a physical switch.
- **Cards (`.card`, `.card-static`, `.card--flush`):** Never nested inside one another. Interactive cards display hover shadow shift; diagram and chart containers stay static.
- **Badges (`.badge`):** Rectangular uppercase mono tags (`1px solid var(--border-subtle)`) indicating verified stack items or domains; interactive badges highlight with `--accent-primary` + `--accent-ink`.
- **Command Palette (`CommandMenu.astro`):** Native `<dialog>` triggered via `Ctrl+K` / `Cmd+K` or navbar button, supporting keyboard arrow navigation, instant filter across pages/projects/credentials, Copy Email (`aria-live`), and clear empty state.
- **Lightbox (`Lightbox.astro`):** Native `<dialog>` inspector for project screenshots, CV preview, and multi-page certificate scans with Loading, Loaded, and CDN Error fallback states plus `Escape`/close button.
- **Interactive Telemetry (`RadarChart.astro`, `ProjectDiagram.astro`, `BenchmarkTable.astro`):** Theme-adaptive SVG charts and pipelines with keyboard-focusable node selectors (`Tab`/`Enter`/`Arrow` keys) and `tabular-nums` benchmark tables.

## Do's and Don'ts

### Do:
- **Do** include `-1px -1px 0px var(--border-strong)` on `.card` shadows so top and left `2px` borders never drop on fractional Windows DPI scaling.
- **Do** pair `--accent-primary` backgrounds exclusively with `--accent-ink` foreground text across buttons, badges, and selection states.
- **Do** enforce `height: 50px` uniform baseline across all Hero CTA buttons (`VIEW PROJECTS`, `VIEW CV`, LinkedIn, GitHub, Email).
- **Do** keep every interactive target `>= 44x44px`, keyboard reachable, and visibly outlined with `:focus-visible`.
- **Do** translate `BPA HIMIT` formally as `Student Representative Council | BPA HIMIT` and separate labels with `|` without parentheses.

### Don't:
- **Don't** invert dark-mode card backgrounds to `#ffffff` on hover (prevents dark-mode flashbangs).
- **Don't** add `READ PROFILE` back into the `/` Hero CTA row, lock `Home` or `Profile` vertical scroll with `overflow: hidden`, or reintroduce fake `EN/ID` placeholder dropdowns.
- **Don't** nest `.card` boxes inside outer `.card` wrappers (use flat surface sections when grouping poster grids).
- **Don't** expose private local files in `img/certificates/` or copy false `"ATS-Friendly Text"` badges onto raster certificate pages.
- **Don't** use em dashes (`U+2014`), rounded pills (`border-radius: 9999px`), or unverified claims (`99.9% uptime`, `YOLO` ownership, `JS/HTML/CSS` core skills).
