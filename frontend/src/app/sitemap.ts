import type { MetadataRoute } from "next";
import { allCalculators } from "@/lib/calculators";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trycalcshub.com";

// High-priority tools (keyword research: highest volume × winnability).
const HIGH_PRIORITY = new Set([
  "mortgage-calculator",
  "compound-interest-calculator",
  "loan-calculator",
  "auto-loan-calculator",
  "mortgage-affordability-calculator",
  "paycheck-calculator",
  "bmi-calculator",
  "calorie-calculator",
  "percentage-calculator",
  "age-calculator",
  "gpa-calculator",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...allCalculators.map((c) => ({
      url: `${SITE_URL}/calculators/${c.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: HIGH_PRIORITY.has(c.slug) ? 0.9 : 0.8,
    })),
    {
      url: `${SITE_URL}/sitemap/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
  ];
}
