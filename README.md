<div align="center">

# Fahim.dev — 3D Concept Market & Portfolio

[![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js_R3F-111827?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)](https://zod.dev/)

*Interactive 3D developer storefront built with procedural Three.js geometry paired with an instant Classic View, both driven from one typed project catalog.*

[Live Site](https://fahim-portfolio-19.vercel.app) · [Classic View](https://fahim-portfolio-19.vercel.app/?view=classic) · [Upwork Profile](https://www.upwork.com) · [GitHub Repo](https://github.com/FahimInit/my-developer-portfolio)

</div>

---

## Overview

This repository powers [fahim-portfolio-19.vercel.app](https://fahim-portfolio-19.vercel.app) using a dual-mode architecture:

1. **3D Concept Market (Default on WebGL devices):** A walkable daylight concept store where visitors walk between numbered aisles, inspect shipped project cartons, browse the rear Tech Stack wall, review background & education at the West Counter, or open a project estimator and thermal receipt at the East Cash Counter.
2. **Classic View (`/?view=classic`):** A scannable traditional Next.js portfolio with live site previews, interactive sandboxes, and direct `Live Demo` / `GitHub` links for recruiters and clients who want an immediate overview.

Both modes read from a single source of truth in [`src/data/portfolio-catalog.ts`](src/data/portfolio-catalog.ts) and switch instantaneously via client state (`ViewModeProvider`) while preserving the shopper's in-store coordinates and zone. Devices without WebGL automatically fall back to Classic View through `WebGLErrorBoundary`.

---

## Key Features

### Store Floor Plan & Zones
- **Entrance & Directory Kiosk:** Spawn concourse with a floor map / fast-travel kiosk linking to every store zone.
- **Project Aisles (`Aisle 01` & `Aisle 02`):** Double-sided gondolas (`SaaS & Platforms`, `Web & LMS Apps`) holding inspectable project cartons with hover/proximity indicators and modal case studies.
- **Tech Stack Wall (`Bay 01`–`03`):** Rear display panels covering Frontend, Backend & Languages, and Tools & Workflow.
- **About & Experience Counter (West):** Developer profile, academic timeline, and delivery workflow.
- **Cash Counter & POS (East):** Interactive Upwork scope estimator backed by `POST /api/estimate` (Zod validation + sliding-window rate limiting) plus a printable thermal receipt resume summary.

### Controls & Cross-Device UX
- **Desktop:** `WASD` or Arrow keys for 8-directional movement, click-to-move floor pathfinding (grid A* around obstacles), `E` or `Enter` to inspect the active station, `Esc` to close modals/mini-map, and overhead aisle beams that clear camera lines when walking inside aisles.
- **Mobile (`390px+`):** Tap-to-walk / tap-to-inspect directly on shelves, a default right-handed virtual thumbstick, viewport-fitted aisle headers, and a `Tap to Inspect` HUD pill anchored clear of the joystick.

---

## Tech Stack & Performance Architecture

- **Framework & UI:** Next.js 15 (App Router), React 19, TypeScript (`strict: true`), Tailwind CSS, `lucide-react`
- **3D Rendering:** Three.js + `@react-three/fiber` + `@react-three/drei`, Zustand (`useStore3D`)
- **Validation & Security:** `zod` schemas in `src/data/portfolio-catalog.ts` and `src/lib/env.ts`, origin verification and rate limiting in `src/lib/security.ts`

### Performance Design Choices
- **Zero `.glb` / `.gltf` assets:** All shelves, signage, exterior plaza props, cash counter hardware, and humanoid characters are constructed procedurally using shared materials and `THREE.InstancedMesh`.
- **Cached 2D Canvas Textures:** Signs, product labels, POS displays, floor tiles, and kiosk screens are rendered once onto offscreen HTML5 Canvases (`CanvasTextureFactory.ts`), cached by key, and explicitly disposed on scene unmount.
- **No WASM physics engine:** Deterministic 2D AABB sliding collision (`collision.ts`) and A* grid navigation (`pathfinding.ts`) run in pure TypeScript with zero bundle bloat.
- **Zero React state churn inside `useFrame`:** Avatar locomotion, beam opacity fading, and camera smoothing read/mutate ref-backed Zustand simulation state (`useStore3D.getState()`), capped at `dpr={[1, 1.5]}` and loaded client-side with `next/dynamic(..., { ssr: false })`.

---

## Project Structure

```text
src/
├── app/
│   ├── api/estimate/route.ts         # Hardened POST endpoint with Zod validation & rate limiting
│   ├── globals.css                   # Multi-theme CSS variables (Obsidian, Linear, Emerald) & print styles
│   ├── layout.tsx                    # Root layout, fonts & ViewModeProvider
│   └── page.tsx                      # Server Component shell composing Classic View + PortfolioShell
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                # Classic View navigation & 3D Store switcher
│   │   ├── PortfolioShell.tsx        # Dynamic ssr:false loader for 3D Store & Classic View switch
│   │   ├── ThemeProvider.tsx         # CSS variable theme switcher
│   │   └── ViewModeProvider.tsx      # WebGL detection, URL sync & state-preserving mode context
│   └── ui/                           # Badge, Button, Card, Modal, SectionHeading
├── config/
│   ├── packages.ts                   # Re-exports packages, addons & estimate schema from catalog
│   └── projects.ts                   # Re-exports PROJECTS & TECH_STACK from catalog
├── data/
│   └── portfolio-catalog.ts          # SINGLE SOURCE OF TRUTH (prepend new projects at index 0)
├── features/
│   ├── hero/                         # Hero, CodeCard, ParticleField & TechMarquee
│   ├── project-sandboxes/            # Classic View grid + Ecommerce, Visualizer & Analytics demos
│   ├── scope-calculator/             # Package picker & /api/estimate brief generator
│   └── store-3d/
│       ├── Store3DExperience.tsx     # Input lifecycle, WebGL error boundary & HUD/modal composition
│       ├── store.ts                  # Zustand store + non-reactive sim refs
│       ├── engine/                   # Pure TS AABB collision, grid A*, input controller & layout
│       ├── scene/                    # CameraRig, InstancedShelves, ProductItems, PlayerAvatar, Plaza
│       └── ui/                       # StoreHUD, StoreModals (Inspect, Receipt, Checkout) & Fallback
├── lib/
│   ├── env.ts                        # Zod-parsed public environment config
│   ├── security.ts                   # Same-origin guard, rate limiter & sanitization helpers
│   └── utils.ts                      # Class merging & currency formatting
└── types/
    └── index.ts                      # Shared domain interfaces
```

### Adding a New Project
Prepend a new `ProjectSpec` entry at index `0` of `PROJECTS` in [`src/data/portfolio-catalog.ts`](src/data/portfolio-catalog.ts) with an `aisleId` (`'aisle-1'` or `'aisle-2'`), `shelfLabel`, and `sku`, and add a matching card accent in `PREVIEW` inside [`src/features/project-sandboxes/ProjectShowcase.tsx`](src/features/project-sandboxes/ProjectShowcase.tsx). Classic View ordering, the Hero `about.ts` highlight, and 3D store shelf placement all update automatically.

---

## Local Setup

```bash
git clone https://github.com/FahimInit/my-developer-portfolio.git
cd my-developer-portfolio
npm install
```

Run the development server:

```bash
npm run dev
```

Verify TypeScript and build output before shipping:

```bash
npm run typecheck
npm run build
npm run start
```

---

## License

MIT
