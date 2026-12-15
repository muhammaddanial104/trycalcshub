# Deploying TryCalcsHub to Hostinger (Auto-Deploy via GitHub Actions)

TryCalcsHub (`https://trycalcshub.com`) uses Next.js 15 static export (`output: "export"` + `trailingSlash: true`) in `frontend/`, which builds into `frontend/out/` (pure HTML/CSS/JS + `.htaccess` + `sitemap.xml` + `robots.txt`).

## 1. Add GitHub Secrets (One-Time Setup)

In your GitHub repository (`muhammaddanial104/trycalcshub`):
**Settings → Secrets and variables → Actions → New repository secret**

Add these 4 secrets from **Hostinger hPanel → Websites → trycalcshub.com → Files → FTP Accounts**:

- `FTP_HOST`: FTP server hostname or IP (e.g. `ftp.trycalcshub.com` or `185.x.x.x`)
- `FTP_USERNAME`: Your FTP username
- `FTP_PASSWORD`: Your FTP password
- `FTP_SERVER_DIR`: Target directory on FTP, ending with `/` (usually `/public_html/`, or `/` if your FTP account's directory is already set to `public_html`)

## 2. How Auto-Deploy Works

Whenever you push to `main` (`.github/workflows/deploy.yml`):
1. GitHub Actions checks out the repo and runs `npm ci` + `npm run build` inside `frontend/`.
2. It verifies `frontend/out/index.html`, `sitemap.xml`, `robots.txt`, and `.htaccess` exist.
3. `SamKirkland/FTP-Deploy-Action` uploads `frontend/out/` to Hostinger `public_html`.
4. `google*.html` (including `googlefa600a8473af077d.html`), `.well-known/**`, and `cgi-bin/**` are excluded so your Google Search Console verification file is never deleted or overwritten.

## 3. Local Verification Before Pushing

```bash
cd frontend
npm ci
npm run build
node ../scripts/smoke-test.mjs
```
