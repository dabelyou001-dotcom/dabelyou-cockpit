# DabelYou — MES-Class AI Supervisor Cockpit

> The CEO sets the direction. The AI runs the operation. Every tool one click away.

A single-screen operational cockpit that treats knowledge work like a manufacturing execution system. Built for CEOs of small teams who need manufacturing-grade discipline without manufacturing-grade overhead.

---

## Quick Deploy (5 minutes)

### Option A: Vercel (Recommended — Zero Config)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → "Add New Project"
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. Done. Your cockpit is live at `your-project.vercel.app`

### Option B: Manual Deploy

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
dabelyou-app/
├── index.html              # Entry point
├── package.json            # Dependencies (React + Vite + Tailwind)
├── vite.config.js          # Vite build config
├── tailwind.config.js      # Design system tokens (Precision Aviator)
├── postcss.config.js       # PostCSS for Tailwind
├── vercel.json             # Vercel deployment config
├── DESIGN.md               # Design system documentation
├── src/
│   ├── main.jsx            # React entry
│   ├── index.css           # Global styles + Tailwind directives
│   └── App.jsx             # Full cockpit application
└── public/                 # Static assets
```

## Design System

The interface follows the **"Precision Aviator"** design language:

- **No borders** — hierarchy through tonal layering
- **Gold (#C9A55C)** reserved for AI-augmented elements
- **Tabular nums** on all time/data displays
- **Frosted glass** navigation with backdrop blur
- **Cognitive shadows** (32-64px blur, blue-tinted, 4-8% opacity)

See `DESIGN.md` for the complete design system documentation.

## Features

- **Live countdown timers** on every actionable item
- **Interactive Confirmation Gate** with authorize/defer
- **AI Supervisor chat** with simulated responses
- **Daily deliverables checklist** with real-time tracking
- **Weekly template overlay** showing plan adherence
- **Smart link buttons** on every task (Drive, Gmail, AppSheet)
- **Responsive** — desktop cockpit + mobile navigation
- **Performance footer** with live metrics

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build | Vite 6 |
| Styling | Tailwind CSS 3 |
| Icons | Material Symbols |
| Fonts | Inter |
| Deploy | Vercel |

## Custom Domain (Optional)

In Vercel dashboard → Settings → Domains → Add `cockpit.dabelyou.com` (or your domain).

---

Built by **Dabelyou** — toward zero email, one screen, maximum productivity.
