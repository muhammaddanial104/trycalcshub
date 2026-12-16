import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CalculatorPanel from "@/components/CalculatorPanel";
import { allCalculators, getCalculator } from "@/lib/calculators";
import { calculatorContentBySlug } from "@/lib/content";
import { calculatorSeoBySlug } from "@/lib/seo";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trycalcshub.com";
const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "TryCalcsHub — Free Online Calculators for Finance, Health, Math and Everyday Life",
};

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
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

const jsonLdScript = (data: object) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const def = getCalculator(slug);
  if (!def) notFound();

  const content = calculatorContentBySlug[slug];
  const seo = calculatorSeoBySlug[slug];
  const url = `${SITE_URL}/calculators/${slug}/`;
  const description = seo?.description ?? def.seoDescription;

  const faqs = [...def.faqs, ...(content?.faqs ?? [])].filter(
    (f, i, arr) => arr.findIndex((x) => x.q === f.q) === i
  );

  const related = (content?.related ?? [])
    .map((s) => getCalculator(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .slice(0, 3);
  const relatedFallback =
    related.length === 3
      ? related
      : allCalculators
          .filter((c) => c.category === def.category && c.slug !== def.slug)
          .slice(0, 3);

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: def.name,
    applicationCategory: "CalculatorApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    url,
    description,
    image: OG_IMAGE.url,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isAccessibleForFree: true,
    publisher: { "@type": "Organization", name: "TryCalcsHub", url: SITE_URL },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: def.category,
        item: `${SITE_URL}/?cat=${encodeURIComponent(def.category)}`,
      },
      { "@type": "ListItem", position: 3, name: def.name, item: url },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to use the ${def.name}`,
    description,
    step: def.howTo.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: step,
    })),
  };
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo?.title ?? def.name,
    url,
    description,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#direct-answer", "h1"],
    },
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      {jsonLdScript(webAppJsonLd)}
      {jsonLdScript(breadcrumbJsonLd)}
      {jsonLdScript(faqJsonLd)}
      {jsonLdScript(howToJsonLd)}
      {jsonLdScript(webPageJsonLd)}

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

      {content && (
        <section
          id="direct-answer"
          aria-label={`What is the ${def.name}?`}
          className="animate-enter mt-6 max-w-3xl rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)] sm:p-7"
        >
          <h2 className="text-base font-semibold text-[#1d1d1f]">
            What is the {def.name}?
          </h2>
          <p className="mt-2 leading-relaxed text-slate-700">{content.answer}</p>
        </section>
      )}

      {content && (
        <section className="mt-8 max-w-3xl space-y-4 leading-relaxed text-slate-600">
          {content.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>
      )}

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
        <h2 className="text-xl font-semibold text-[#1d1d1f]">
          How to use the {def.name}
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-slate-600">
          {def.howTo.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        {content && (
          <>
            <h2 className="mt-8 text-xl font-semibold text-[#1d1d1f]">
              {content.formulaHeading}
            </h2>
            <div className="mt-3 space-y-3 leading-relaxed text-slate-600">
              {content.formula.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </>
        )}

        {content?.table && (
          <div className="mt-8 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="pb-3 text-left font-semibold text-[#1d1d1f]">
                {content.table.caption}
              </caption>
              <thead>
                <tr>
                  {content.table.headers.map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="border-b border-black/[0.08] py-2 pr-4 font-semibold text-[#1d1d1f]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="border-b border-black/[0.04] py-2 pr-4 text-slate-600"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {content && (
          <>
            <h2 className="mt-8 text-xl font-semibold text-[#1d1d1f]">
              How we calculate, accuracy and sources
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              {content.accuracy} Every calculation runs in your browser — no
              data is collected or saved, and results are estimates, not
              financial or medical advice.
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Method based on: {content.sources.join("; ")}.
            </p>
          </>
        )}
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-semibold text-[#1d1d1f]">
          Frequently asked questions
        </h2>
        <div className="mt-4 space-y-3">
          {faqs.map((f, idx) => (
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

      {relatedFallback.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-[#1d1d1f]">Related calculators</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedFallback.map((r, idx) => (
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
