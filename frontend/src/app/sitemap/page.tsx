import type { Metadata } from "next";
import Link from "next/link";
import { allCalculators, categories } from "@/lib/calculators";

export const metadata: Metadata = {
  title: "Sitemap — All Calculators | TryCalcsHub",
  description:
    "Browse all 25+ free online calculators on TryCalcsHub organized by category: Finance, Health, Math, and Everyday.",
  alternates: { canonical: "/sitemap/" },
};

export default function HtmlSitemapPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <header className="animate-enter max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-[#1d1d1f] sm:text-4xl">
          Sitemap
        </h1>
        <p className="mt-2 text-slate-500">
          Browse every calculator on TryCalcsHub by category, or view the{" "}
          <a
            href="/sitemap.xml"
            className="font-medium text-emerald-600 hover:underline"
          >
            XML Sitemap
          </a>{" "}
          for search engines.
        </p>
      </header>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {categories.map((cat) => {
          const items = allCalculators.filter((c) => c.category === cat);
          return (
            <section
              key={cat}
              className="rounded-3xl border border-black/[0.05] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
                <h2 className="text-lg font-semibold text-[#1d1d1f]">{cat}</h2>
                <span className="rounded-full bg-[#f5f5f7] px-2.5 py-0.5 text-xs font-medium text-slate-500">
                  {items.length} tools
                </span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {items.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/calculators/${c.slug}/`}
                      className="group flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="font-medium text-[#1d1d1f] group-hover:text-emerald-600">
                        {c.name}
                      </span>
                      <span className="truncate text-xs text-slate-400">
                        {c.short}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
