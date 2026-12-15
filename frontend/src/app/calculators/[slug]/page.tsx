import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CalculatorPanel from "@/components/CalculatorPanel";
import { allCalculators, getCalculator } from "@/lib/calculators";
import { calculatorSeoBySlug } from "@/lib/seo";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trycalcshub.com";

export function generateStaticParams() {
  return allCalculators.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const def = getCalculator(slug);
  if (!def) return {};
  const seo = calculatorSeoBySlug[slug];
  const title = seo?.title ?? def.seoTitle;
  const description = seo?.description ?? def.seoDescription;
  const url = `${SITE_URL}/calculators/${slug}/`;
  return {
    title,
    description,
    keywords: seo?.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "TryCalcsHub",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const def = getCalculator(slug);
  if (!def) notFound();

  const related = allCalculators
    .filter((c) => c.category === def.category && c.slug !== def.slug)
    .slice(0, 4);
  const seo = calculatorSeoBySlug[slug];
  const url = `${SITE_URL}/calculators/${slug}/`;

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: def.name,
    applicationCategory: "CalculatorApplication",
    operatingSystem: "Any",
    url,
    description: seo?.description ?? def.seoDescription,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: def.category,
        item: `${SITE_URL}/?cat=${encodeURIComponent(def.category)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: def.name,
        item: url,
      },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: def.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webAppJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-[#1d1d1f] hover:underline">
          Home
        </Link>
        {" / "}
        <Link
          href={`/?cat=${encodeURIComponent(def.category)}`}
          className="hover:text-[#1d1d1f] hover:underline"
        >
          {def.category}
        </Link>
        {" / "}
        <span className="font-medium text-[#1d1d1f]">{def.name}</span>
      </nav>

      <h1 className="animate-enter mt-4 text-3xl font-bold tracking-tight text-[#1d1d1f] sm:text-4xl">
        {def.name}
      </h1>
      <p
        style={{ "--delay": "70ms" } as React.CSSProperties}
        className="animate-enter mt-2 max-w-3xl text-lg text-slate-500"
      >
        {def.description}
      </p>

      <div
        style={{ "--delay": "140ms" } as React.CSSProperties}
        className="animate-enter mt-8"
      >
        <CalculatorPanel slug={def.slug} />
      </div>

      <section
        data-reveal=""
        className="mt-12 max-w-3xl rounded-3xl border border-black/[0.05] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)] sm:p-7"
      >
        <h2 className="text-xl font-semibold text-[#1d1d1f]">How to use</h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-slate-600">
          {def.howTo.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-semibold text-[#1d1d1f]">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {def.faqs.map((f, idx) => (
            <div
              key={f.q}
              data-reveal=""
              style={{ "--delay": `${idx * 50}ms` } as React.CSSProperties}
              className="rounded-3xl border border-black/[0.05] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
            >
              <h3 className="font-semibold text-[#1d1d1f]">{f.q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-[#1d1d1f]">Related calculators</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r, idx) => (
              <Link
                key={r.slug}
                href={`/calculators/${r.slug}/`}
                data-reveal=""
                style={{ "--delay": `${idx * 60}ms` } as React.CSSProperties}
                className="rounded-3xl border border-black/[0.05] bg-white p-5 shadow-[0_2px_16px_rgba(0,0,0,0.03)] transition hover:-translate-y-0.5 hover:border-black/[0.09] hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)]"
              >
                <h3 className="font-semibold text-[#1d1d1f]">{r.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{r.short}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
