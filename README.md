# Ayush Kumar — Portfolio

Industrial-oriented technical portfolio: Edge AI, autonomous UAV systems (ROS 2 / PX4), EV powertrain, and data engineering.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel (free)

### Option A — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option B — GitHub + Vercel Dashboard

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the repository — Vercel auto-detects Next.js.
4. Deploy. Your site will be at `https://<project>.vercel.app`.

## Stack

- Next.js 16 (App Router, Turbopack) with React 19 and the React Compiler
- TypeScript 6
- Tailwind CSS 4 (CSS-first theme in `src/app/globals.css`)
- CSS scroll-driven animations; ESLint 9 flat config

TypeScript 7 and ESLint 10 are held back until `eslint-config-next`'s plugins support them.

All site content lives in `src/data/portfolio.ts`.
