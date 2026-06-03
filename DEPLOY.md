# Deploy to Vercel (free global URL)

Your portfolio is ready at `C:\Users\User\Projects\ayush-kumar-portfolio`.

## Fastest path (recommended)

1. **Install Node.js LTS** from [https://nodejs.org](https://nodejs.org) (includes `npm`).
2. Open PowerShell in this folder:

```powershell
cd C:\Users\User\Projects\ayush-kumar-portfolio
npm install
npm run build
npx vercel login
npx vercel --prod
```

3. Vercel prints your live URL, e.g. `https://ayush-kumar-portfolio.vercel.app`.

## GitHub + Vercel (auto-deploy on every push)

1. Create a repo on GitHub (e.g. `ayush-kumar-portfolio`).
2. Push this project:

```powershell
git remote add origin https://github.com/aykumar21/ayush-kumar-portfolio.git
git push -u origin master
```

3. Go to [https://vercel.com/new](https://vercel.com/new) → Import the repo → Deploy (no config needed; Next.js is auto-detected).

## Custom domain (optional)

In Vercel → Project → Settings → Domains, add your domain (free `*.vercel.app` subdomain is included).
