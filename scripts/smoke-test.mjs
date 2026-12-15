// CalcHub smoke test: starts the production server, fetches every page,
// and checks status 200 + the exact computed default result (SSR output).
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PORT = 3100;
const BASE = `http://localhost:${PORT}`;

// slug -> substring that must appear in the SSR HTML (proves the
// calculator computed correctly with its default inputs).
const CHECKS = {
  "": ["TryCalcsHub", "Free Online Calculators", "Search calculators"],
  "mortgage-calculator": ["$1,896.20", "Mortgage Calculator", "FAQPage"],
  "compound-interest-calculator": ["$20,096.61", "Compound Interest Calculator"],
  "loan-calculator": ["$405.53", "Loan Calculator"],
  "investment-calculator": ["$142,438.10", "Investment Calculator"],
  "amortization-calculator": ["$1,060.66", "Amortization Calculator"],
  "auto-loan-calculator": ["$534.63", "Auto Loan Calculator"],
  "mortgage-affordability-calculator": ["$352,243", "Mortgage Affordability Calculator"],
  "refinance-calculator": ["$268.07", "Refinance Calculator"],
  "retirement-calculator": ["$655,378", "Retirement Calculator"],
  "paycheck-calculator": ["$4,250.00", "Paycheck Calculator"],
  "bmi-calculator": ["22.9", "BMI Calculator"],
  "calorie-calculator": ["2,759 kcal", "Calorie Calculator"],
  "body-fat-calculator": ["24.9%", "Body Fat Calculator"],
  "ideal-weight-calculator": ["75.0 kg", "Ideal Weight Calculator"],
  "percentage-calculator": ["30.00", "Percentage Calculator"],
  "area-calculator": ["50.00", "Area Calculator"],
  "volume-calculator": ["200.00", "Volume Calculator"],
  "ratio-calculator": ["2.00 : 3.00", "Ratio Calculator"],
  "scientific-calculator": ["180.0000", "Scientific Calculator"],
  "tip-calculator": ["$9.00", "Tip Calculator"],
  "age-calculator": ["31 years, 5 months, 20 days", "Age Calculator"],
  "gpa-calculator": ["3.61", "GPA Calculator"],
  "discount-calculator": ["$60.00", "Discount Calculator"],
  "unit-converter": ["6.2137 mi", "Unit Converter"],
  "date-calculator": ["1,069 days", "Date Calculator"],
};

const EXTRA = {
  "/sitemap.xml": ["mortgage-calculator", "bmi-calculator"],
  "/robots.txt": ["sitemap.xml"],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForServer(tries = 30) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(`${BASE}/`);
      if (res.ok) return true;
    } catch {}
    await sleep(500);
  }
  return false;
}

async function startStaticServer(rootDir) {
  const server = http.createServer(async (req, res) => {
    const reqPath = (req.url || "/").split("?")[0];
    let filePath = path.join(rootDir, reqPath);
    try {
      const stat = await fs.stat(filePath);
      if (stat.isDirectory()) filePath = path.join(filePath, "index.html");
    } catch {
      filePath = path.join(rootDir, "404.html");
    }
    try {
      const data = await fs.readFile(filePath);
      res.writeHead(200);
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
  await new Promise((resolve) => server.listen(PORT, resolve));
  return server;
}

async function main() {
  const outDir = fileURLToPath(new URL("../frontend/out", import.meta.url));
  const server = await startStaticServer(outDir);
  let passed = 0;
  let failed = 0;
  const failures = [];
  try {
    if (!(await waitForServer())) {
      console.error("FAIL: server did not start");
      process.exitCode = 1;
      return;
    }
    const jobs = [];
    for (const [slug, needles] of Object.entries(CHECKS)) {
      const path = slug ? `/calculators/${slug}/` : "/";
      jobs.push([path, needles]);
    }
    for (const [path, needles] of Object.entries(EXTRA)) jobs.push([path, needles]);

    for (const [path, needles] of jobs) {
      const res = await fetch(`${BASE}${path}`);
      const body = await res.text();
      const missing = needles.filter((n) => !body.includes(n));
      if (res.status !== 200 || missing.length > 0) {
        failed++;
        failures.push(`${path}: status ${res.status}, missing ${JSON.stringify(missing)}`);
        console.log(`FAIL ${path}`);
      } else {
        passed++;
        console.log(`PASS ${path}`);
      }
    }
    console.log(`\n${passed} passed, ${failed} failed, ${passed + failed} total`);
    if (failures.length) {
      console.log("Failures:");
      for (const f of failures) console.log(" - " + f);
      process.exitCode = 1;
    }
  } finally {
    server.close();
  }
}

main();
