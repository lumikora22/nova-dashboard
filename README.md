# Nova — Sales Analytics Dashboard

A polished, animated analytics dashboard that visualizes sales data with a responsive, SaaS-style UI. Front-end showcase project that consumes the [**Sales Analytics API**](https://github.com/lumikora22/sales-analytics-api) backend — a full-stack story from an optimized MySQL/Redis backend to a delightful interface.

> **Live demo:** https://nova-dashboard-rose.vercel.app
> **Backend repo:** https://github.com/lumikora22/sales-analytics-api

![Nova dashboard walkthrough](docs/demo.gif)

---

## What this project demonstrates

- **Motion & micro-interactions** — scroll-reveal animations, animated KPI counters, hover states on cards/rows/buttons.
- **Data visualization** — a Recharts line chart with a live date-range filter and a naive-vs-optimized comparison sourced straight from the backend's two report endpoints.
- **Design system thinking** — consistent 8px spacing, one typography scale, a single accent color, dark/light mode with no flash of the wrong theme.
- **Real-world UI patterns** — KPI cards, a sortable/filterable/paginated data table, a detail drawer, skeleton loaders, empty states.
- **Full-stack integration with a graceful fallback** — fetches live data from the Sales Analytics API when `NEXT_PUBLIC_API_URL` is set and reachable; otherwise (or on fetch failure) it transparently falls back to seeded mock data, so the deployed demo always works even when the backend is asleep.
- **Responsive** — mobile to ultrawide, no horizontal scroll on the page body (only the table scrolls within its own container).

---

## Tech stack

`Next.js 16 (App Router)` · `TypeScript` · `Tailwind CSS v4` · `shadcn/ui (Base UI primitives)` · `Framer Motion` · `Recharts` · `TanStack Query` · `next-themes`

---

## Screens

1. **Landing** — animated hero, scroll-reveal feature highlights, CTA into the dashboard.
2. **Dashboard overview** (`/dashboard`) — KPI cards (total sales, total orders, avg. ticket) with animated counters, a date-range picker, and a revenue chart with **Naive / Optimized** tabs that hit the backend's two `/reports/sales` implementations and show the measured latency for each — the ~490x speedup is the whole point of the backend, and this is where it's visible.
3. **Products** (`/dashboard/products`) — sortable/filterable/paginated table of mock products; row click opens an animated drawer with a per-product breakdown. Explicitly labeled **Demo data** in the UI — the backend has no products endpoint, and this dashboard doesn't pretend otherwise.
4. **Dark / light mode** — persisted preference, smooth transition.

| Landing | Dashboard (light) | Dashboard (dark) | Products |
|---|---|---|---|
| ![Landing](docs/landing.png) | ![Dashboard light](docs/dashboard-light.png) | ![Dashboard dark](docs/dashboard-dark.png) | ![Products](docs/products.png) |

---

## Data: two modes

- **Live mode** — set `NEXT_PUBLIC_API_URL` to a running instance of the [Sales Analytics API](https://github.com/lumikora22/sales-analytics-api) (`docker-compose up` in that repo, default `http://localhost:3000`). The sales chart and KPI cards fetch real data from `/reports/sales` and `/reports/sales/optimized`.
- **Demo mode** — leave `NEXT_PUBLIC_API_URL` unset (or let a request fail) and the app seeds realistic mock data instead, with a simulated latency gap so the naive/optimized comparison still tells its story. This is what the deployed demo runs, since the backend isn't hosted anywhere persistent.
- The Products view always runs on mock data — there is no live counterpart for it.

---

## Getting started

```bash
git clone https://github.com/lumikora22/nova-dashboard
cd nova-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To connect a local instance of the backend, set `NEXT_PUBLIC_API_URL=http://localhost:3000` in `.env.local` — but see [the backend repo](https://github.com/lumikora22/sales-analytics-api) for its own port, since running both on 3000 will collide (start the API first, then run this app on another port with `npm run dev -- -p 3001`, or point `NEXT_PUBLIC_API_URL` at wherever the API actually ends up).

---

## Deployment

Deployed on [Vercel](https://vercel.com). No environment variables are set in production, so the live demo always runs in mock mode.

```bash
npm install -g vercel
vercel --prod
```

---

## Project structure

```
src/
  app/                landing, dashboard, products routes
  components/
    dashboard/        KPI cards, chart, products table, date range picker, detail drawer
    providers/         TanStack Query + next-themes providers
    ui/                shadcn/ui primitives
  hooks/               useSalesReport, useMockProducts, useCountUp
  lib/                 api client, shared types
  mock/                seeded mock sales + products data
```
