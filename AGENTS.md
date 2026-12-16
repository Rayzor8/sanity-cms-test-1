# AGENTS.md — Beauty Influencer & Content Creator Portfolio

## 1. Project Overview
A fullstack portfolio web application built for a non-technical client (Beauty Influencer & Content Creator), featuring **Home** (`/`), **About & Media Kit** (`/about`), and **Works** (`/works`) pages, paired with an **Embedded Sanity Studio** (`/studio`) so the client can independently update banners, profile photos, and portfolio works with real-time live updates.

## 2. Tech Stack & Versions
- **Framework:** Next.js 16 (App Router, `src/` directory)
- **Language:** TypeScript (Strict Mode)
- **Styling & UI:** Tailwind CSS + shadcn/ui (`button`, `card`, `badge`, `tabs`, `separator`) + Lucide React
- **CMS & Data Fetching:** Sanity CMS (`next-sanity` with `defineLive`, `@sanity/image-url`, `@portabletext/react`)
- **Validation:** Zod v4
- **Hosting:** Vercel (Frontend + Embedded Studio) & Sanity Cloud (Content Lake)

## 3. Folder Structure
```text
src/
├── app/
│   ├── (frontend)/               # Public route group (isolated from Sanity Studio styles)
│   │   ├── layout.tsx            # Navbar, Footer, and <SanityLive/>
│   │   ├── page.tsx              # Home: Hero, Banner Image, Featured Works
│   │   ├── about/page.tsx        # About: Profile photo, Bio (PortableText), Media Kit stats
│   │   └── works/page.tsx        # Works: Portfolio gallery with category filter tabs
│   ├── api/
│   │   └── debug/route.ts        # Local JSON inspection endpoint (?page=works for /works, default /)
│   ├── studio/
│   │   └── [[...tool]]/page.tsx  # Embedded Sanity Studio for non-technical client
│   ├── globals.css
│   └── layout.tsx                # Root HTML layout
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   ├── work-card.tsx             # Reusable portfolio card (typed via WORKS_QUERYResult[number])
│   └── works-gallery.tsx         # Client component for category filtering via shadcn Tabs
└── sanity/
    ├── lib/
    │   ├── cached-queries.ts     # Optional "use cache" wrappers for sanityFetch (if cacheComponents is enabled)
    │   ├── client.ts             # Sanity client (useCdn: false)
    │   ├── image.ts              # urlFor() image builder helper
    │   ├── live.ts               # defineLive setup (sanityFetch & SanityLive)
    │   └── queries.ts            # GROQ queries (HOME_QUERY, ABOUT_QUERY, WORKS_QUERY)
    ├── schemaTypes/
    │   ├── homePage.ts           # Singleton: Hero, Banner Image, Featured Works (max 3)
    │   ├── aboutPage.ts          # Singleton: Bio, Profile Photo, Audience Stats, Contact Email
    │   ├── work.ts               # Collection: Endorsements, skincare, makeup, and UGC works
    │   └── index.ts              # Schema registry
    └── structure.ts              # Custom Studio sidebar (enforces homePage & aboutPage singletons)