# TryCalcsHub — SEO / GEO / AEO Checklist

**Site:** https://trycalcshub.com · **Date:** 16 Dec 2026 · **Status:** implemented locally, NOT pushed (awaiting Danial's approval)
**Build:** `npm run build` in `frontend/` — 0 errors, **33/33 static pages** exported (`output: 'export'`, `trailingSlash: true` unchanged).

## Applied to every calculator page (all 25)

- [x] Unique SEO title 50–60 chars with primary keyword (`src/lib/seo.ts`)
- [x] Unique meta description 150–160 chars with CTA
- [x] Keywords meta from `KEYWORD-RESEARCH.md` (primary + secondary + long-tail)
- [x] H1 = calculator name (primary keyword); H2s carry secondary keywords (formula heading, how-to, FAQ)
- [x] GEO direct-answer box at top: "What is the [Calculator]?" — 40–60 words, definition + formula + verified worked example, plain static HTML (`id="direct-answer"`)
- [x] 150–200 word intro above the calculator
- [x] How-to steps + 180–260 word formula section below the calculator, with worked example
- [x] Reference/comparison table on every page (BMI categories, activity multipliers, grade points, shape formulas, tip %, etc.)
- [x] E-E-A-T section: "How we calculate, accuracy and sources" with honest limits + named sources (WHO, CFPB, NIST, Mifflin-St Jeor, Devine, US Navy…)
- [x] FAQ section: 7 questions per page (3 existing + 4 new from long-tail research), natural language, direct-answer-first
- [x] Internal linking: exactly 3 related calculators per page (curated, not just same-category)
- [x] Canonical `https://trycalcshub.com/calculators/[slug]/` (trailing slash consistent)
- [x] Open Graph + Twitter `summary_large_image` with `og:image` (`/og-image.png`, 1200×630) and alt text
- [x] JSON-LD: WebApplication, BreadcrumbList, FAQPage, HowTo, WebPage + SpeakableSpecification (`#direct-answer`, `h1`)
- [x] All content prerendered in static HTML — no JS-only text for crawlers/AI engines

## Site-wide

- [x] Homepage: title 58 chars, description 155 chars, canonical, OG/Twitter image, WebSite + SoftwareApplication schema
- [x] `sitemap.xml`: 27 URLs (home priority 1.0 weekly; 11 high-priority tools 0.9, other tools 0.8, monthly; `/sitemap/` page 0.3)
- [x] `robots.txt`: `User-Agent: * Allow: /` (unchanged behaviour) + explicit Allow for AI crawlers (GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended) for GEO; sitemap declared
- [x] New `frontend/public/og-image.png` (1200×630 branded share image)

## Per-page primary keyword (from KEYWORD-RESEARCH.md)

| Page | Primary keyword | Priority |
|---|---|---|
| /calculators/mortgage-calculator/ | mortgage calculator | High |
| /calculators/compound-interest-calculator/ | compound interest calculator | High |
| /calculators/loan-calculator/ | loan calculator (+ EMI) | High |
| /calculators/investment-calculator/ | investment calculator | Medium |
| /calculators/amortization-calculator/ | amortization calculator | Medium |
| /calculators/auto-loan-calculator/ | auto loan calculator | High |
| /calculators/mortgage-affordability-calculator/ | how much house can I afford | High |
| /calculators/refinance-calculator/ | refinance calculator | Medium |
| /calculators/retirement-calculator/ | retirement calculator | Medium |
| /calculators/paycheck-calculator/ | paycheck calculator | High |
| /calculators/bmi-calculator/ | BMI calculator | High |
| /calculators/calorie-calculator/ | calorie calculator | High |
| /calculators/body-fat-calculator/ | body fat calculator | Medium |
| /calculators/ideal-weight-calculator/ | ideal weight calculator | Medium |
| /calculators/percentage-calculator/ | percentage calculator | High |
| /calculators/area-calculator/ | area calculator | Medium |
| /calculators/volume-calculator/ | volume calculator | Medium |
| /calculators/ratio-calculator/ | ratio calculator | Medium |
| /calculators/scientific-calculator/ | scientific calculator | Low |
| /calculators/tip-calculator/ | tip calculator | Medium |
| /calculators/age-calculator/ | age calculator | High |
| /calculators/gpa-calculator/ | GPA calculator | High |
| /calculators/discount-calculator/ | discount calculator | Medium |
| /calculators/unit-converter/ | unit converter | Medium |
| /calculators/date-calculator/ | date calculator | Medium |

## Honesty / accuracy notes

- Content only claims what each tool actually does. Examples: mortgage = principal & interest only (taxes/insurance must be added); amortization has no extra-payment input (explained, not claimed); scientific calculator supports + − * / ( ) ^ % only (no trig/log — title/keywords corrected accordingly); paycheck uses user-entered flat tax rates (Texas = 0% state rate); GPA is 4 courses on a 4.0 scale, CGPA conversion explained as guidance; marla/tola/gallon are reference factors, not converter modes.
- **Bug fixed:** body-fat calculator applied inch-based US Navy constants to centimetre inputs (inflating results, e.g. default man 24.9% instead of 18.5%; women far worse). `calculators.ts` now converts cm → inches first; content examples updated to match.
- Every worked-example number was computed and verified (BMI 22.9, mortgage $1,896.20, GPA 3.61, etc.). No fake ratings, user counts, or "100% accurate" claims; no review schema.

## NOT changed (safety rules)

- `.github/workflows/deploy.yml` — untouched
- GitHub Secrets / FTP / Hostinger / deployment logic — untouched
- `frontend/public/.htaccess` — untouched
- `googlefa600a8473af077d.html` (Search Console verification) — untouched
- Design / Option F UI, calculator logic (except the body-fat unit fix above), `next.config.ts` static export — unchanged
- Nothing committed or pushed — awaiting Danial's approval

## Files changed (13)

Modified: `frontend/src/lib/seo.ts`, `frontend/src/app/calculators/[slug]/page.tsx`, `frontend/src/app/page.tsx`, `frontend/src/app/layout.tsx`, `frontend/src/app/sitemap.ts`, `frontend/src/app/robots.ts`, `frontend/src/lib/calculators.ts` (body-fat fix only).
Added: `frontend/src/lib/content.ts`, `frontend/src/lib/content-parts/batch1.ts` … `batch5.ts`, `frontend/public/og-image.png`, `frontend/SEO-CHECKLIST.md` (this file). `frontend/KEYWORD-RESEARCH.md` was added in the previous step.
