import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trycalcshub.com";

// All crawlers allowed, including AI answer engines (GEO): GPTBot (ChatGPT),
// PerplexityBot, ClaudeBot, Google-Extended (Gemini/AI Overviews training),
// CCBot and Applebot-Extended. Calculator pages are fully crawlable.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "CCBot",
          "Applebot-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
