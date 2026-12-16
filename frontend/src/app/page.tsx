import type { Metadata } from "next";
import Link from "next/link";
import HomeClient from "@/components/HomeClient";
import { homeSeo } from "@/lib/seo";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trycalcshub.com";

export const metadata: Metadata = {
  title: homeSeo.title,
  description: homeSeo.description,
  keywords: homeSeo.keywords,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: homeSeo.title,
    description: homeSeo.description,
    url: `${SITE_URL}/`,
    type: "website",
    siteName: "TryCalcsHub",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "TryCalcsHub — Free Online Calculators for Finance, Health, Math and Everyday Life",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeSeo.title,
    description: homeSeo.description,
    images: [`${SITE_URL}/og-image.png`],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "TryCalcsHub",
  description:
    "Free online calculators for finance, health, math and everyday life.",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TryCalcsHub",
  applicationCategory: "CalculatorApplication",
  operatingSystem: "Any",
  url: SITE_URL,
  description: homeSeo.description,
  image: `${SITE_URL}/og-image.png`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  isAccessibleForFree: true,
  publisher: { "@type": "Organization", name: "TryCalcsHub", url: SITE_URL },
};

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="animate-enter mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/80 px-3.5 py-1 text-xs font-medium text-slate-600 shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          100% Private · Runs in your browser
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1d1d1f] sm:text-5xl">
          TryCalcsHub
        </h1>
        <p className="mt-3 text-lg text-slate-500">
          Free Online Calculators — fast, accurate, and private. No sign-up, no
          records saved.
        </p>
      </header>

      <div className="mt-10">
        <HomeClient />
      </div>

      <section
        data-reveal=""
        className="mx-auto mt-16 max-w-3xl rounded-3xl border border-black/[0.05] bg-white p-8 text-center shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
      >
        <h2 className="text-xl font-semibold text-[#1d1d1f]">Why TryCalcsHub?</h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-500 sm:text-base">
          Every calculator runs entirely in your browser — your numbers never
          leave your device. Each tool has its own page with a clear formula,
          step-by-step guidance and answers to common questions, so you can
          trust the result and understand how it was calculated.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-600">
          <span className="text-slate-400">Popular:</span>
          <Link
            className="rounded-full bg-[#f5f5f7] px-3 py-1 transition hover:bg-emerald-50 hover:text-emerald-700"
            href="/calculators/mortgage-calculator/"
          >
            Mortgage Calculator
          </Link>
          <Link
            className="rounded-full bg-[#f5f5f7] px-3 py-1 transition hover:bg-rose-50 hover:text-rose-700"
            href="/calculators/bmi-calculator/"
          >
            BMI Calculator
          </Link>
          <Link
            className="rounded-full bg-[#f5f5f7] px-3 py-1 transition hover:bg-emerald-50 hover:text-emerald-700"
            href="/calculators/compound-interest-calculator/"
          >
            Compound Interest
          </Link>
          <Link
            className="rounded-full bg-[#f5f5f7] px-3 py-1 transition hover:bg-amber-50 hover:text-amber-700"
            href="/calculators/calorie-calculator/"
          >
            Calorie Calculator
          </Link>
        </div>
      </section>
    </main>
  );
}
