# CFD Trading Course App – Design Brainstorm

## Context
A professional mobile-first web app for @riskrightfx's CFD Trading Course. 21 modules, landing/sales page, course player, progress tracking. Audience: serious retail traders.

---

<response>
<probability>0.07</probability>
<text>

## Idea A: "Terminal Dark" — Bloomberg-Inspired Trading Interface

**Design Movement:** Financial Terminal Brutalism meets modern SaaS dark mode

**Core Principles:**
1. Data-first hierarchy — content is the hero, chrome is minimal
2. Monospace accents paired with clean sans-serif body text
3. High-contrast, purposeful color — green for progress/positive, amber for warnings, white for data
4. Grid discipline — every element snaps to an invisible 8px grid

**Color Philosophy:**
- Background: deep charcoal `#0D1117` (GitHub dark, not pure black)
- Surface: `#161B22` for cards
- Accent: Electric green `#00FF88` for CTAs, progress, active states
- Warning/Gold: `#F0B429` for premium/locked content
- Text: `#E6EDF3` primary, `#8B949E` secondary

**Layout Paradigm:**
- Sidebar navigation on desktop, bottom tab bar on mobile
- Module list as a dense, scannable data table (not cards)
- Content area uses a "terminal window" aesthetic with subtle scanlines
- Landing page: asymmetric split — left is bold headline + CTA, right is animated chart/mockup

**Signature Elements:**
1. Glowing green progress bar that pulses when a module is completed
2. Monospace module numbers (01, 02, 03...) as large decorative numerals
3. Subtle grid/dot pattern background on hero sections

**Interaction Philosophy:**
- Instant, snappy transitions (150ms) — traders don't like lag
- Hover states reveal additional metadata (module duration, difficulty)
- Keyboard-navigable module list

**Animation:**
- Number counters animate on landing page (e.g., "21 Modules", "120 Pages")
- Module cards slide in from left on route change
- Progress bar fills with a smooth ease-out

**Typography System:**
- Display: `Space Grotesk` Bold 700 — for headings and module numbers
- Body: `Inter` 400/500 — for content text
- Mono: `JetBrains Mono` — for code-like accents, stats, prices

</text>
</response>

<response>
<probability>0.08</probability>
<text>

## Idea B: "Obsidian Gold" — Premium Finance Academy

**Design Movement:** Luxury editorial meets fintech — think Economist magazine + Stripe

**Core Principles:**
1. Restraint as luxury — generous whitespace, sparse elements
2. Gold as the only accent — used sparingly for maximum impact
3. Serif display type for authority and credibility
4. Asymmetric editorial layouts that break the grid intentionally

**Color Philosophy:**
- Background: warm off-white `#FAFAF7` (not pure white — warmer, more premium)
- Surface: `#F2F0EB` for card backgrounds
- Accent: Deep gold `#C9A84C` — used only for borders, icons, CTAs
- Dark: `#1A1A2E` for text and hero backgrounds
- Muted: `#8A8A8A` for secondary text

**Layout Paradigm:**
- Landing page: full-bleed dark hero with a single large serif headline, then light content below
- Module list: editorial card grid with large module numbers as watermarks
- Course player: clean two-column layout — sidebar TOC + main content area
- Mobile: single column, generous padding, sticky progress header

**Signature Elements:**
1. Gold horizontal rule separators between sections
2. Large watermark module numbers (e.g., "07") behind card content in very light opacity
3. Pull-quote styling for key trading concepts

**Interaction Philosophy:**
- Slow, deliberate transitions (300ms ease) — premium feels unhurried
- Hover reveals a gold left-border accent on module cards
- Smooth scroll between sections

**Animation:**
- Fade-up entrance animations on scroll for content sections
- Gold shimmer effect on the CTA button
- Progress ring (circular) instead of bar

**Typography System:**
- Display: `Playfair Display` Bold — for hero headlines and module titles
- Body: `Source Sans 3` Regular — highly readable for long-form content
- Accent: `Playfair Display` Italic — for pull quotes and callouts

</text>
</response>

<response>
<probability>0.06</probability>
<text>

## Idea C: "Slate & Teal" — Modern Fintech Dashboard

**Design Movement:** Contemporary SaaS dashboard — clean, structured, professional

**Core Principles:**
1. Information density balanced with breathing room
2. Teal as a trustworthy, non-aggressive accent color
3. Card-based modular layout that scales from mobile to desktop
4. Progress and achievement are visually celebrated

**Color Philosophy:**
- Background: light slate `#F8FAFC` 
- Surface: pure white `#FFFFFF` cards with subtle shadows
- Primary: Deep teal `#0F766E` for CTAs and active states
- Secondary: Slate `#334155` for headings
- Muted: `#94A3B8` for secondary text
- Success: `#10B981` for completed modules

**Layout Paradigm:**
- Top navigation bar with logo + progress indicator
- Module grid: 3-column on desktop, 2-column on tablet, 1-column on mobile
- Course player: full-width content with floating sidebar TOC
- Landing page: centered hero with gradient background, then feature sections

**Signature Elements:**
1. Module completion badges with checkmarks
2. Sticky progress header showing "X of 21 modules complete"
3. Difficulty tags (Beginner / Intermediate / Advanced) on each module card

**Interaction Philosophy:**
- Smooth 200ms transitions
- Module cards lift on hover (translateY -2px + shadow increase)
- Completed modules show a green checkmark overlay

**Animation:**
- Progress bar animates on page load
- Module cards stagger-animate into view
- Confetti burst when completing the final module

**Typography System:**
- Display: `DM Sans` Bold 700 — clean, modern, approachable
- Body: `DM Sans` Regular 400 — consistent, readable
- Mono: `Fira Code` — for stats and numbers

</text>
</response>

---

## Selected Design: **Idea B — "Obsidian Gold"**

This is the strongest choice for a CFD trading course because:
- The premium editorial aesthetic builds immediate trust and authority in a high-skepticism niche
- Gold accents signal financial expertise without being garish
- The serif/sans-serif pairing creates a sophisticated hierarchy that feels like a professional financial publication
- The warm off-white background is easier on the eyes for long reading sessions (module content)
