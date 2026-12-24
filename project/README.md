# HexaDev Website — Architecture & Component Guide

> **Living Document:** Keep this `README.md` updated whenever new sections, components, data files, or assets are added to the website.

This is the official **HexaDev** company website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.  
The codebase is organized around **modular component architecture**—separating page sections, reusable UI subcomponents, icons, and content data so any developer can quickly understand how everything connects and update content without touching layout logic.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal) to view the site.

---

## Typography & Styling

- **Fonts** (`app/layout.tsx` & `app/globals.css`):
  - **UI & Headings:** `Plus Jakarta Sans` (`--font-plus-jakarta`)
  - **Monospace / Code Labels:** `JetBrains Mono` (`--font-jetbrains-mono`)
- **Theme & Animations** (`app/globals.css`):
  - `.sf-hero-gradient`: Soft white-to-mint vertical gradient used on the Service section.
  - `@keyframes hexadev-spin-slow`: Continuous slow rotation for the hero sunburst doodle.
  - `@keyframes sf-panel-fade`, `sf-tab-fill`, `sf-float`: Smooth tab transitions, auto-tour progress bar, and floating KPI badge animations (all wrapped in `prefers-reduced-motion: no-preference`).

---

## Scroll Animations & Section Blending

- **`components/components/motion/ScrollReveal.tsx`**: Reusable wrapper that fades/slides its children in when they scroll into view (`variant`: `fade-up`, `fade-down`, `fade-left`, `fade-right`, `zoom-in`; `delay` in ms for staggering). Wrap any new section content with it to keep the whole site animated consistently.
- **`components/components/motion/ScrollProgressBar.tsx`**: Thin green reading-progress bar fixed at the top of the page (rendered in `app/page.tsx`).
- **Hero load entrance**: `HeroSection` and `Navbar` use pure-CSS classes (`sf-enter-up`, `sf-enter-zoom`, `sf-enter-left`, `sf-enter-right`, `sf-enter-down`) with a `--enter-delay` stagger, so above-the-fold content animates without waiting for JavaScript.
- **Hero → Service blend**: The hero card gently shrinks into its dark frame while scrolling (`.sf-hero-recede`, CSS scroll timeline—progressive enhancement). The Service section starts with a dark curved `.sf-blend-band` that continues the hero frame, plus a "What We Do" bridge cue, so both sections flow as one.
- **Accessibility**: All motion respects `prefers-reduced-motion`, and a `<noscript>` rule in `app/layout.tsx` shows revealed content if JavaScript is disabled.

---

## Folder Structure & Why It Is Organized This Way

```text
project/
├── app/
│   ├── globals.css           # Tailwind v4 theme tokens, gradients, and keyframe animations
│   ├── layout.tsx            # Root HTML layout, Google Fonts setup, and page metadata
│   └── page.tsx              # Main landing page assembling top-level sections
├── components/
│   ├── icons/
│   │   └── HeroIcons.tsx     # BrandLogo SVG + decorative/UI icons for Navbar & Hero
│   ├── layout/
│   │   └── Navbar.tsx        # Floating pill navbar + responsive mobile drawer
│   ├── sections/
│   │   ├── HeroSection.tsx   # Top hero banner (viewport-responsive height & 3-col layout)
│   │   └── services/
│   │       └── ServiceSection.tsx  # Interactive Services showcase section (#service)
│   └── components/
│       └── services/
│           ├── ServiceTabs.tsx         # Interactive service tab bar + progress bar
│           ├── ServicePreviewCard.tsx  # Browser-chrome preview window + floating KPI badges
│           └── ServiceDetailsPanel.tsx # Plain-English headline, deliverables & CTAs
├── data/
│   └── services.ts           # Non-technical copy, deliverables, and image paths for all 4 services
└── public/
    └── images/               # Unique, non-reused images for Hero and each Service tab
```

### Why This Separation?
1. **`sections/` vs `components/`**: Page-level sections (`HeroSection`, `ServiceSection`) live in `components/sections/` and manage layout and state, while their smaller UI building blocks live in `components/components/<feature>/`.
2. **`data/` separation**: Marketing copy and service items live in `data/services.ts` so copywriters or developers can edit text or add a new service without digging through JSX.
3. **Pure non-technical copy**: All user-facing text in `data/services.ts` and `ServiceSection.tsx` is written in plain, everyday business language so non-technical clients immediately understand the value.

---

## How Components Connect

```text
app/page.tsx
 ├── HeroSection (components/sections/HeroSection.tsx)
 │    ├── Navbar (components/layout/Navbar.tsx)
 │    │    └── BrandLogo, MenuHamburgerIcon, CloseIcon (components/icons/HeroIcons.tsx)
 │    └── SunburstDoodleIcon, SparkRaysDoodleIcon, CurlyLoopArrowIcon, StarIcon (HeroIcons.tsx)
 │
 └── ServiceSection (components/sections/services/ServiceSection.tsx)  [#service]
      ├── data/services.ts (SERVICES array)
      ├── ServiceTabs (components/components/services/ServiceTabs.tsx)
      ├── ServicePreviewCard (components/components/services/ServicePreviewCard.tsx)
      └── ServiceDetailsPanel (components/components/services/ServiceDetailsPanel.tsx)
```

---

## Component & File Reference

### 1. Page & Layout
- **`app/page.tsx`**: Composes the landing page (`<HeroSection />` followed by `<ServiceSection />`).
- **`app/layout.tsx`**: Loads `Plus Jakarta Sans` and `JetBrains Mono`, applies font CSS variables to `<html>`, and defines SEO metadata.
- **`app/globals.css`**: Configures Tailwind v4 `@theme inline` font tokens, `.sf-hero-gradient`, and motion-safe CSS animations.

### 2. Navigation & Hero
- **`components/layout/Navbar.tsx`**: Client component rendering the floating `#0F1B1F` pill navbar. Features centered `BrandLogo` on desktop, left-aligned logo + green circular hamburger toggle on mobile, `Escape` key & click-outside dismissal, and a floating mobile drawer with no layout shift.
- **`components/sections/HeroSection.tsx`**: Viewport-height responsive hero (`100svh`-aware) with the `#132227` outer frame, rounded-bottom white container, fluid `clamp()` headline, concentric circular portrait backdrop (`/images/hero-developer.jpg`), floating glassmorphic dual-pill CTA bar, left description + `"Innovate Your Brand"` CTA, and right 5-star `"24×7 Care"` badge.
- **`components/icons/HeroIcons.tsx`**: Centralizes `BrandLogo` (`HEXA <DEV>` SVG) and inline SVG doodles/icons (`MenuHamburgerIcon`, `CloseIcon`, `StarIcon`, `SunburstDoodleIcon`, `SparkRaysDoodleIcon`, `CurlyLoopArrowIcon`).

### 3. Service Section (`#service`)
- **`components/sections/services/ServiceSection.tsx`**: Client component managing the active service index, `5.6s` auto-cycling timer, hover-to-pause behavior, manual Pause/Resume toggle, and `prefers-reduced-motion` check.
- **`components/components/services/ServiceTabs.tsx`**: Horizontally scrollable tab bar with active state styling and an animated bottom progress bar (`sf-tab-progress`).
- **`components/components/services/ServicePreviewCard.tsx`**: Renders the macOS-style dark browser chrome header, the active service's unique 16:10 image, and two floating KPI badges (stacked as a 2-column grid on mobile, floating on `sm+`).
- **`components/components/services/ServiceDetailsPanel.tsx`**: Displays the eyebrow label, plain-English headline, summary paragraph, checkmark deliverables list, and primary/secondary action buttons.
- **`data/services.ts`**: Strongly typed (`ServiceItem`) array of the 4 services (*Websites & Stores*, *Mobile Apps*, *Windows Software*, *Graphic & Brand Design*), each mapped to its own unique image in `public/images/`:
  - `/images/service-web.jpg`
  - `/images/service-mobile.jpg`
  - `/images/service-windows.jpg`
  - `/images/service-design.jpg`
