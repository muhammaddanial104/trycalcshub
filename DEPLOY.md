# Deploying CalcHub to Vercel

## 1. Push to GitHub

```bash
cd calc-hub
git init
git add .
git commit -m "CalcHub: 25 calculators, Next.js 15"
git branch -M main
git remote add origin https://github.com/<your-username>/calchub.git
git push -u origin main
```

`frontend/.gitignore` (created by `npm install` / Next.js) excludes
`node_modules` and `.next` — do not commit those.

## 2. Import into Vercel

1. Go to https://vercel.com/new and import the GitHub repo.
2. **Root Directory: `frontend`** (important — the Next.js app lives there).
3. Framework preset: Next.js (auto-detected).
4. Environment variable (optional but recommended):
   - `NEXT_PUBLIC_SITE_URL` = your real domain, e.g. `https://calchub.app`
   - If unset, it defaults to `https://calchub.app`, which only affects
     canonical URLs, sitemap and OG tags — the site still works.
5. Click **Deploy**. Vercel gives a live `*.vercel.app` URL immediately.

## 3. Custom domain (later, optional)

Vercel dashboard → Project → Settings → Domains → add your domain and
follow the DNS instructions. Update `NEXT_PUBLIC_SITE_URL` to match and
redeploy so canonicals are correct.

## 4. After deploy

- Check the homepage and 2–3 calculator pages load.
- Submit the sitemap (`https://<your-domain>/sitemap.xml`) to Google Search
  Console and Bing Webmaster Tools.
- No backend server, database or env secrets are needed — the site is fully
  static.

## Local preview before deploy

```bash
cd frontend
npm install
npm run build
npm run start        # http://localhost:3000
node ../scripts/smoke-test.mjs   # 28 checks, must all pass
```
