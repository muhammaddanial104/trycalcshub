// On-page SEO / GEO / AEO content per calculator.
// Plain-text content rendered into static HTML so search engines and AI
// crawlers (ChatGPT, Gemini, Perplexity, AI Overviews) can read and cite it.

export interface CalcContent {
  /** 40–60 word direct answer: definition + formula + worked example. */
  answer: string;
  /** 150–200 words total, shown above the calculator. */
  intro: string[];
  /** H2 heading for the formula section (carries a secondary keyword). */
  formulaHeading: string;
  /** Formula + explanation paragraphs below the calculator. */
  formula: string[];
  /** Optional comparison/reference table (GEO). */
  table?: { caption: string; headers: string[]; rows: string[][] };
  /** Additional FAQs; merged with the calculator's existing FAQs (5–7 total). */
  faqs: { q: string; a: string }[];
  /** Exactly 3 related calculator slugs for internal linking. */
  related: string[];
  /** E-E-A-T: how the result is calculated / accuracy note. */
  accuracy: string;
  /** E-E-A-T: named sources the method is based on. */
  sources: string[];
}

import { batch1 } from "./content-parts/batch1";
import { batch2 } from "./content-parts/batch2";
import { batch3 } from "./content-parts/batch3";
import { batch4 } from "./content-parts/batch4";
import { batch5 } from "./content-parts/batch5";

export const calculatorContentBySlug: Record<string, CalcContent> = {
  ...batch1,
  ...batch2,
  ...batch3,
  ...batch4,
  ...batch5,
};
