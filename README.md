# 🚀 LearnHub — Next-Gen Student Dashboard

A futuristic, dark-mode learning dashboard built with Next.js 15 (App Router), Supabase, Framer Motion, and Tailwind CSS v4. Features a Bento Grid layout with staggered animations, live data fetching, and responsive design.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-ff69b4)

## 🏗️ Architecture

### Server / Client Component Split

The app follows a clear separation of concerns between server and client:

| Layer | Type | Responsibility |
|---|---|---|
| `layout.tsx` | Server | Root layout, fonts, metadata, static shell |
| `page.tsx` | Server | Suspense boundary orchestration |
| `DashboardContent.tsx` | Server (async) | Supabase data fetching |
| `DashboardGrid.tsx` | Client | Receives data as props, orchestrates animated tiles |
| `BentoGrid.tsx` | Client | Staggered entrance animations |
| `Sidebar.tsx` | Client | Interactive nav with layoutId animations |
| All Tiles | Client | Individual tile rendering with Framer Motion |

**Data Flow:**
```
Server: page.tsx → Suspense → DashboardContent (fetches from Supabase)
                     ↓ props
Client: DashboardGrid → BentoGrid → [HeroTile, CourseTile[], ActivityTile]
```

### Why This Split?

- **DashboardContent** is a Server Component so the Supabase query runs on the server with no client-side bundle cost and no exposed credentials in client JS.
- **DashboardGrid** is the "boundary" — it receives serialized data as props and activates Framer Motion for animations.
- **Suspense** wraps the async fetch, showing `DashboardSkeleton` during loading.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project (free tier works)

### 1. Clone & Install

```bash
git clone <repo-url>
cd learning-dashboard
npm install
```

### 2. Set Up Supabase

1. Create a new Supabase project at [supabase.com/dashboard](https://supabase.com/dashboard)
2. Go to **SQL Editor** and run the migration script:

```bash
# Copy the contents of supabase/migration.sql into the SQL Editor and execute
```

3. Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

Get your keys from **Supabase Dashboard → Settings → API**:
- `NEXT_PUBLIC_SUPABASE_URL` → Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` → `anon` / `public` key

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🎨 Design Decisions

### Animation Strategy
- All animations use **`transform` and `opacity` only** — zero layout shifts (CLS = 0).
- Framer Motion **spring physics** (`stiffness: 300, damping: 20`) used throughout for natural feel.
- **Staggered entrance**: Tiles appear sequentially using `staggerChildren`.
- **Progress bars** animate from 0% to target using `scaleX` (GPU-accelerated).
- **Nav highlight** uses Framer Motion `layoutId` for shared layout animations.

### Responsive Breakpoints
| Viewport | Sidebar | Grid | Navigation |
|---|---|---|---|
| Desktop (>1024px) | Full with labels | 4-column | Sidebar |
| Tablet (768–1024px) | Icons only | 2-column | Collapsed sidebar |
| Mobile (<768px) | Hidden | 1-column | Bottom nav bar |

### Styling Architecture
- **Tailwind CSS v4** with `@theme inline` for design tokens.
- **BEM-inspired CSS classes** for component styles (`.glow-card__content`).
- **CSS custom properties** for theme consistency.
- **Grain texture** via SVG noise filter overlay for depth.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Server — root layout with sidebar
│   ├── page.tsx            # Server — Suspense boundary
│   ├── loading.tsx         # Full-page skeleton
│   ├── error.tsx           # Error boundary with retry
│   └── globals.css         # Design system + component styles
├── components/
│   ├── DashboardContent.tsx  # Server — async Supabase fetch
│   ├── DashboardGrid.tsx     # Client — animated grid orchestrator
│   ├── DashboardSkeleton.tsx # Skeleton loading state
│   ├── layout/
│   │   ├── Sidebar.tsx         # Collapsible nav + layoutId
│   │   ├── MobileNav.tsx       # Bottom nav for mobile
│   │   └── DashboardShell.tsx  # Semantic <main> wrapper
│   ├── tiles/
│   │   ├── HeroTile.tsx        # Welcome + streak
│   │   ├── CourseTile.tsx      # Course card with progress
│   │   ├── ActivityTile.tsx    # Contribution heatmap
│   │   └── BentoGrid.tsx       # Staggered grid container
│   └── ui/
│       ├── ProgressBar.tsx     # Animated progress bar
│       ├── DynamicIcon.tsx     # Lucide icon resolver
│       ├── SkeletonTile.tsx    # Pulsing skeleton
│       └── GlowCard.tsx        # Hover-glow card wrapper
├── lib/
│   ├── supabase/
│   │   ├── server.ts           # Server Supabase client
│   │   └── types.ts            # TypeScript interfaces
│   └── utils.ts                # Helpers (cn, activity data)
└── supabase/
    └── migration.sql           # DB setup + seed data
```

## ⚡ Challenges & Solutions

1. **Server/Client boundary**: The main challenge was keeping data fetching on the server while enabling Framer Motion (client-only). Solved by creating `DashboardContent` as an async Server Component that passes data as serializable props to `DashboardGrid` (Client).

2. **Zero CLS animations**: All hover and entrance animations use only `transform` and `opacity`, avoiding properties that trigger layout recalculation. Progress bars animate `scaleX` instead of `width`.

3. **Dynamic icon resolution**: Instead of dynamic imports (which would break Server Components), used a static lookup table mapping icon name strings to Lucide components.

4. **Responsive sidebar**: The sidebar uses Framer Motion's `animate` for width transitions with spring physics, while the mobile nav uses `layoutId` for smooth active-state transitions.

## 📜 License

MIT
