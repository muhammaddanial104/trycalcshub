# CalcHub — All 25 Calculators

Every calculator is a real working tool on its own SEO page at
`/calculators/<slug>/`, with How-to-use, FAQs and JSON-LD. All compute
client-side; nothing is saved.

## Finance (10)

| # | Calculator | URL | What it does |
|---|---|---|---|
| 1 | Mortgage Calculator | `/calculators/mortgage-calculator/` | Monthly P&I payment + yearly amortisation table |
| 2 | Compound Interest Calculator | `/calculators/compound-interest-calculator/` | Future value with contributions, year-by-year balance |
| 3 | Loan Calculator | `/calculators/loan-calculator/` | Monthly payment, total interest, yearly schedule |
| 4 | Investment Calculator | `/calculators/investment-calculator/` | Projected future value, contributions vs growth |
| 5 | Amortization Calculator | `/calculators/amortization-calculator/` | Full yearly payoff schedule |
| 6 | Auto Loan Calculator | `/calculators/auto-loan-calculator/` | Monthly car payment with down payment + trade-in |
| 7 | Mortgage Affordability Calculator | `/calculators/mortgage-affordability-calculator/` | Max home price via the 28/36 rule |
| 8 | Refinance Calculator | `/calculators/refinance-calculator/` | New payment, monthly saving, break-even months |
| 9 | Retirement Calculator | `/calculators/retirement-calculator/` | Projected nest egg at retirement age |
| 10 | Paycheck Calculator | `/calculators/paycheck-calculator/` | Net pay per period after flat federal + state tax |

## Health (4)

| # | Calculator | URL | What it does |
|---|---|---|---|
| 11 | BMI Calculator | `/calculators/bmi-calculator/` | BMI (kg/m²) with WHO bands + healthy weight range |
| 12 | Calorie Calculator | `/calculators/calorie-calculator/` | TDEE via Mifflin-St Jeor + loss/gain targets |
| 13 | Body Fat Calculator | `/calculators/body-fat-calculator/` | US Navy method from waist/neck/height (+hip) |
| 14 | Ideal Weight Calculator | `/calculators/ideal-weight-calculator/` | Devine formula + healthy BMI range |

## Math (5)

| # | Calculator | URL | What it does |
|---|---|---|---|
| 15 | Percentage Calculator | `/calculators/percentage-calculator/` | % of a number, increase/decrease, % change |
| 16 | Area Calculator | `/calculators/area-calculator/` | Rectangle, square, circle, triangle, trapezoid |
| 17 | Volume Calculator | `/calculators/volume-calculator/` | Box, cylinder, sphere, cone |
| 18 | Ratio Calculator | `/calculators/ratio-calculator/` | Simplify, percentage split, split a total |
| 19 | Scientific Calculator | `/calculators/scientific-calculator/` | Expression evaluator (+ − × ÷ ^ % parentheses) |

## Everyday (6)

| # | Calculator | URL | What it does |
|---|---|---|---|
| 20 | Tip Calculator | `/calculators/tip-calculator/` | Tip, total bill, per-person split |
| 21 | Age Calculator | `/calculators/age-calculator/` | Exact age in years/months/days + totals lived |
| 22 | GPA Calculator | `/calculators/gpa-calculator/` | Weighted GPA (4.0 scale) from 4 courses |
| 23 | Discount Calculator | `/calculators/discount-calculator/` | Sale price, savings, total with tax |
| 24 | Unit Converter | `/calculators/unit-converter/` | Length, weight, temperature |
| 25 | Date Calculator | `/calculators/date-calculator/` | Days/weeks/months/business days between dates |

## Adding a calculator

Add one entry to `frontend/src/lib/calculators.ts` (in the right category
array) with slug, name, SEO fields, FAQs, input fields and a `compute`
function. The page, sitemap entry, search index and related-calculator links
are generated automatically — no other file needs editing.
