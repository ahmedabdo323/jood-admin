# Jood Admin

Admin panel boilerplate built with Next.js 15, React 19, Ant Design 5, and TypeScript.

## Getting Started

```bash
npm install   # or pnpm install
npm run dev   # starts on http://localhost:3002
```

## Project Structure

```
jood-admin/
├── app/
│   ├── layout.tsx              # Root layout (fonts, AntdRegistry)
│   ├── page.tsx                # Redirects to /dashboard
│   ├── globals.css             # Global + RTL styles
│   └── (app)/                  # Authenticated app group
│       ├── layout.tsx          # Providers + AppLayout shell
│       ├── dashboard/page.tsx  # Dashboard page
│       └── _examples/page.tsx  # DataTable demo page
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx       # Sidebar + Header + Content shell
│   │   ├── AppSidebar.tsx      # Collapsible sidebar with menu
│   │   ├── AppHeader.tsx       # Top bar with locale switch + user menu
│   │   └── PageBreadcrumb.tsx  # Reusable page breadcrumb + title
│   └── table/
│       └── DataTable.tsx       # Reusable table with search, pagination, empty state
├── providers/
│   ├── locale-provider.tsx     # i18n context (EN/AR) with t() function
│   └── antd-provider.tsx       # Ant Design ConfigProvider with RTL + theme
├── hooks/                      # Custom hooks (add as needed)
├── lib/                        # Utilities, API client, constants
└── public/                     # Static assets
```

## Reusable Components

### `<DataTable>`
Generic table with built-in search bar, refresh button, pagination, empty state, and loading.

### `<PageBreadcrumb>`
Breadcrumb + page title + optional subtitle and action buttons.

### Locale Provider
- `useLocale()` → `{ locale, direction, setLocale, t }`
- Translations in `providers/locale-provider.tsx`
- Supports `{param}` interpolation: `t('table.showTotal', { from: 1, to: 10, total: 100 })`

## Tech Stack

| Tool | Version |
|------|---------|
| Next.js | 15 |
| React | 19 |
| Ant Design | 5 |
| TypeScript | 5.8 |
