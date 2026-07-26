# AuraFlow Dashboard

A premium SaaS productivity and business management dashboard built with modern web technologies. Inspired by the design language of Linear, Stripe, Notion, Vercel, and Framer.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS v4
- **Animation:** Framer Motion
- **Charts:** Recharts
- **Icons:** Lucide React
- **Typography:** Inter (Google Fonts)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Pages

| Route | Description |
|---|---|
| `/` | Dashboard overview with stats, charts, activity feed |
| `/login` | Split-screen login with branding |
| `/users` | User management with data table, filters, modals |
| `/analytics` | Interactive charts and business metrics |
| `/settings` | Account settings with 8 sections |

## Features

- 🎨 Custom design system with 12+ reusable components
- 🌗 Dark mode with smooth transitions
- ⌨️ Command palette (Ctrl+K)
- 📊 Interactive charts (Area, Bar, Pie, Line, Heatmap)
- 📱 Fully responsive (desktop, tablet, mobile)
- ♿ WCAG-friendly with keyboard navigation and ARIA labels
- ✨ Micro-interactions with Framer Motion
- 🔍 Search and filter functionality
- 📋 Data table with sorting, pagination, bulk actions

## Project Structure

```
auraflow-dashboard/
├── public/
├── src/
│   ├── app/
│   │   ├── (dashboard)/
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx
│   │   │   ├── help/
│   │   │   │   └── page.tsx
│   │   │   ├── invoices/
│   │   │   │   └── page.tsx
│   │   │   ├── messages/
│   │   │   │   └── page.tsx
│   │   │   ├── projects/
│   │   │   │   └── page.tsx
│   │   │   ├── reports/
│   │   │   │   └── page.tsx
│   │   │   ├── settings/
│   │   │   │   └── page.tsx
│   │   │   ├── tasks/
│   │   │   │   └── page.tsx
│   │   │   ├── users/
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── breadcrumb.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dropdown.tsx
│   │   │   ├── input.tsx
│   │   │   ├── modal.tsx
│   │   │   ├── pagination.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── tooltip.tsx
│   │   ├── activity-timeline.tsx
│   │   ├── calendar-widget.tsx
│   │   ├── chart-card.tsx
│   │   ├── command-palette.tsx
│   │   ├── sidebar.tsx
│   │   ├── stat-card.tsx
│   │   ├── top-nav.tsx
│   │   └── weather-widget.tsx
│   ├── context/
│   │   ├── sidebar-context.tsx
│   │   └── theme-context.tsx
│   ├── hooks/
│   │   ├── use-animated-counter.ts
│   │   └── use-command-palette.ts
│   └── lib/
│       └── dummy-data.ts
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
└── README.md
```
