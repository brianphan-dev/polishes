# Polishes Nail & Spa — Flagship Web Prototype

**Live Site:** [https://polishesnailspa.com](https://polishesnailspa.com)  
**Location:** 750 Concourse Cir, Suite 105, Middle River, MD 21220 *(Greenleigh at Crossroads)*

An editorial luxury web prototype for **Polishes Nail & Spa**, pairing a warm, unhurried studio visual language with high-conversion interactive tooling and zero-code bilingual operations for non-tech-savvy owners.

---

## Design System Overview (For Design Review)

- **Aesthetic Direction:** Warm Editorial Luxury (inspired by Paintbox NYC & Sundays Studio), modernized for accessible Greenleigh neighborhood pricing (`Gel $40 · BIAB $55 · Gel-X $65 · Pedicures $38–$78`).
- **Surface Palette:** Oat Milk `#F8F4EE`, Porcelain Cream `#FDFBF7`, Warm Linen `#F1EAE0`, Soft Sandstone `#E5DBC9`.
- **Typography:** `Cormorant Garamond` (editorial display serif), `Plus Jakarta Sans` (UI/body), `JetBrains Mono` (micro-tags, durations, prices).
- **Accessible Ink & Swatches:** Deep Espresso `#231B17` (>13:1 on Oat Milk) & Warm Umber `#564840` — avoiding low-contrast white-on-pastel traps. Live 5-shade **Studio Swatch Switcher** (`champagne`, `cherry`, `matcha`, `rosewood`, `espresso`) driven by CSS variables in `src/styles/global.css`.

## Key Interactive Modules

| Section / Feature | Component | Highlights |
| :--- | :--- | :--- |
| **Hero & Studio Swatch Switcher** | `src/components/HeroSection.tsx` | Live 5-shade theme switcher, neighborhood rates strip, studio trust bar |
| **Clean Standard Lab & Rehab Slider** | `src/components/StoryAndCleanLab.tsx` | 4-pillar autoclave & single-use hygiene proof + interactive Before/After BIAB slider |
| **Interactive Service Menu** | `src/components/ServiceMenu.tsx` | Zero-PDF tabbed menu with durations, "Best for…" guidance, visual 4-tier art guide |
| **Filterable Nail Art Lookbook** | `src/components/LookbookGallery.tsx` | Multi-facet filtering (Vibe, Shape, Tier, Artist), "Book This Look" recipe modal, live sync with Owner Demo uploads |
| **Nail Studio Concierge & Bilingual Card** | `src/components/NailStudioConcierge.tsx` | Parametric 2D SVG nail shape/length/skin-tone/finish visualizer + 5-step price/time estimator + **Bilingual EN/VI "Show Your Tech / Đưa Cho Thợ Xem" Card** with Full-Screen Chair Mode & HTML5 Canvas PNG export |
| **Artists, Bridal & Ritual Club** | `src/components/ArtistsRoster.tsx`, `CelebrationsAndClub.tsx` | Artisan cards with live lookbook strips, multi-chair Bridal/Group Concierge form, capped `$25/mo` Ritual Club, Digital Gift Card composer |
| **Greenleigh Visit Map & FAQ** | `src/components/LocationReviewsFaq.tsx` | Custom architectural Greenleigh SVG map, dynamic hours, curated reviews, FAQ accordion |
| **Zero-Login Booking Modal** | `src/components/BookingModal.tsx` | 3-step guest booking flow pre-populated from any Look, Service, Artist, or Concierge set |
| **Owner Demo · Chủ Tiệm Drawer** | `src/components/OwnerDemoDrawer.tsx` | 3-tap Vietnamese mobile photo uploader (`Đăng Ảnh Nail`) with 1-tap Family Curator approval gate + Auto-Expiring Holiday Banner (`Thông Báo Ngày Lễ`) |

---

## Local Development

```bash
npm install
npm run dev        # http://127.0.0.1:4321
npm run check      # Astro + TypeScript strict diagnostics
npm run build      # Static output -> dist/
npm run preview    # Preview production build
```

## Tech Stack

- **Framework:** [Astro 5](https://astro.build) (static output, zero-JS baseline with React islands)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Interactivity & Motion:** React 19 + `motion/react` + `lucide-react`
- **Hosting:** Cloudflare Pages (`polishesnailspa.com`)
