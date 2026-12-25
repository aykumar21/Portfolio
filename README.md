# Ayush Kumar 艾佑司 | Portfolio

Personal portfolio of an embedded software engineer working on edge AI, autonomous UAV systems (ROS 2 / PX4), EV powertrain and industrial analytics.

**Live site: [ayush-kumar-embedded.vercel.app](https://ayush-kumar-embedded.vercel.app)**

## Features

- Animated constellation background with a wireframe drone that flies between waypoints
- Career timeline that fills in as you scroll
- Hand-drawn SVG schematics for each focus area
- Contact form with clear success and error messages
- Responsive layout for phone, tablet and desktop
- Respects the visitor's reduced-motion setting

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev) with the React Compiler
- [TypeScript 6](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- CSS scroll-driven animations and the Canvas API
- Hosted on [Vercel](https://vercel.com)

## Run locally

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/aykumar21/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |
| `npm run typecheck` | Check the TypeScript types |

## Project structure

```text
public/                  Resume, images and certificates
src/app/                 Page, layout and global styles
src/components/          UI components
src/data/portfolio.ts    Most of the site's content
```

## Deployment

Every push to `master` is deployed to the live site automatically by Vercel.

## Contact

- [LinkedIn](https://www.linkedin.com/in/ayush-kumar-7b2a59142/)
- [GitHub](https://github.com/aykumar21)
