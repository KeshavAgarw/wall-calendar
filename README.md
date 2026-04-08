# Wall Calendar — Interactive React Component

A polished, interactive wall calendar component built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Inspired by a physical wall calendar aesthetic with a hero image, date grid, and integrated notes section.

---

## ✨ Features

### Core
- **Wall calendar aesthetic** — prominent hero landscape photo per month, Playfair Display serif typography
- **Day range selector** — click a start date and an end date; visual states for start, end, and in-between days; live hover preview before committing
- **Integrated notes section** — attach notes to any selected date range or single day; notes persist via `localStorage`
- **Fully responsive** — two-column desktop layout collapses to stacked single-column on mobile

### Creative extras
- **Three photo themes** — Ocean (blue), Forest (green), Ember (red) — switch via dots in the hero image; choice persists via `localStorage`
- **12 unique photos per theme** (36 total) — one per calendar month, changes as you navigate
- **Holiday markers** — known holidays render in italic; hover to see the holiday name in a tooltip
- **Note indicator dots** — amber dot on any date that has a saved note
- **Saved notes panel** — recent notes listed as chips at the bottom of the panel with individual delete
- **Flip animation** — subtle keyframe animation when navigating between months

---

## 🗂 Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout (fonts, metadata)
│   ├── page.tsx          # Entry point
│   └── globals.css       # Tailwind + custom animations
├── components/
│   ├── CalendarWidget.tsx # Top-level shell, wires everything together
│   ├── HeroPanel.tsx      # Hero image + month title + nav arrows + theme dots
│   ├── CalendarGrid.tsx   # Day-of-week header + 42-cell date grid
│   └── NotesPanel.tsx     # Range display + textarea + saved notes chips
├── data/
│   └── themes.ts          # Theme configs (colors, 12 images each) + holidays + constants
├── hooks/
│   └── useCalendar.ts     # All calendar state & logic (range selection, notes, localStorage)
└── types/
    └── index.ts           # Shared TypeScript types
```

### Key design decisions
- **`useCalendar` hook** centralises all state — navigation, range selection, hover preview, notes CRUD, theme persistence. Components stay purely presentational.
- **`data/themes.ts`** is the single source of truth for theme colours, Unsplash image URLs (per month), and holiday definitions. Swap images or add themes here without touching component code.
- **`localStorage`** is used for notes and theme preference — no backend, no database, no auth.
- **`next/image`** with `remotePatterns` for Unsplash — images are optimised and lazy-loaded.
- **TypeScript strict mode** throughout.

---

## 🚀 Running Locally

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Steps

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/wall-calendar.git
cd wall-calendar

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

### Build for production

```bash
npm run build
npm start
```

---

## 🌐 Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel
```

No environment variables are required — the app is fully client-side.

---

## 🎨 Customisation

### Add a new theme
In `src/data/themes.ts`, add an entry to `THEMES`:
```ts
{
  id: "arctic",
  label: "Arctic",
  accent: "#0ea5e9",
  accentLight: "#e0f2fe",
  accentDark: "#0284c7",
  accentEnd: "#8b5cf6",
  noteDot: "#f59e0b",
  dotColor: "#0ea5e9",
  images: [ /* 12 Unsplash URLs */ ],
}
```

### Add or edit holidays
Edit the `HOLIDAYS` record in `src/data/themes.ts`. Keys are `"month-day"` (1-indexed):
```ts
"12-25": "Christmas Day",
"10-31": "Halloween",
```

---

## 🛠 Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Fonts | DM Sans + Playfair Display (Google Fonts) |
| Images | next/image + Unsplash |
| Persistence | localStorage (client-only) |
| Deployment | Vercel |
