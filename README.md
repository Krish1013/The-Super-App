# 🚀 Super App — All-in-One Entertainment & Productivity Hub

A production-grade Next.js 15 application demonstrating senior-level React architecture, clean code organization, and pixel-perfect Figma implementation. Built as a multi-page "Super App" with registration, category selection, an interactive dashboard with 5 widgets, and a OMDB-powered entertainment page.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-5-orange?style=flat-square)

---

## ✨ Features

### Pages
- **Registration** — Form with real-time validation (React Hook Form)
- **Category Selection** — Interactive 3×3 grid with animated selection
- **Dashboard** — 5 fully-functional widgets in responsive grid
- **Entertainment** — OMDB movie discovery grouped by genre
- **Error States** — Custom 404 and error pages

### Dashboard Widgets
| Widget | Features |
|--------|----------|
| **User Profile** | Gradient card, initials avatar, category chips |
| **Weather** | OpenWeatherMap, geolocation, auto-refresh (15 min), skeleton loading |
| **Notes** | Auto-save (500ms debounce), localStorage persistence |
| **News** | Auto-rotating carousel (2s), fade animation, pause on hover |
| **Countdown Timer** | SVG progress ring, completion sound, browser notification, persist on refresh |

### Technical Highlights
- ⚡ **Dynamic imports** and route-level code splitting
- 🗂️ **Zustand** state management with persist middleware
- 🎨 **Pixel-perfect** Figma implementation with design tokens
- 📱 **Fully responsive** (320px → 1440px+)
- ♿ **Accessible** — ARIA labels, keyboard nav, semantic HTML
- 🛡️ **Error boundaries** with retry capability
- 🔄 **API integration** — Weather, News (proxied), TMDB

---

## 🏗️ Architecture

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/news/           # Server-side NewsAPI proxy
│   ├── categories/         # Category selection route
│   ├── dashboard/          # Dashboard route
│   ├── movies/             # Entertainment route
│   ├── layout.js           # Root layout (fonts, SEO)
│   ├── page.js             # Registration (home)
│   ├── not-found.js        # Custom 404
│   └── error.js            # Error boundary page
├── components/
│   ├── ui/                 # Reusable: Button, Input, Modal, etc.
│   ├── forms/              # Registration form, category cards
│   ├── dashboard/          # 5 dashboard widgets
│   ├── movies/             # Movie cards, modal, category rows
│   ├── layout/             # Sidebar, DashboardLayout
│   └── pages/              # Full page compositions
├── store/                  # Zustand store with all slices
├── services/               # API service layer (Axios)
├── hooks/                  # Custom hooks (weather, news, timer, etc.)
├── constants/              # Design tokens (colors, spacing, typography)
└── styles/                 # Global CSS
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 15** | App Router, SSR, API routes |
| **React 19** | UI library |
| **Zustand 5** | Global state management + localStorage persist |
| **Tailwind CSS v4** | Utility-first styling |
| **Axios** | HTTP client with interceptors |
| **React Hook Form** | Form validation |
| **Framer Motion** | Animations & transitions |
| **React Icons** | Icon library |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd super-app

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
```

### Environment Variables

Edit `.env.local` with your API keys:

```env
NEXT_PUBLIC_WEATHER_API_KEY=your_openweathermap_key
NEXT_PUBLIC_NEWS_API_KEY=your_newsapi_key
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_key
```

**Get free API keys:**
- [OpenWeatherMap](https://openweathermap.org/api) — Weather data
- [WorldNewsAPI](https://worldnewsapi.com/) — News headlines
- [OMDB](https://www.omdbapi.com) — Movie database

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## 🌐 Deployment (Vercel)

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

### Environment Variables on Vercel
Add the three API keys in **Project Settings → Environment Variables**.

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout |
|-----------|-------|--------|
| Mobile | 320px+ | Single column |
| Tablet | 768px+ | 2-column grid |
| Desktop | 1024px+ | Full sidebar + grid |
| Large | 1440px+ | Expanded sidebar |

---

## 📸 Screenshots

> Add screenshots here after deployment

---

## 📄 License

MIT
