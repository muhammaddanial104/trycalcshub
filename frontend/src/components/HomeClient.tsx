"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { allCalculators, categories } from "@/lib/calculators";

const categoryStyles: Record<
  string,
  { badge: string; iconBg: string; symbol: string }
> = {
  Finance: {
    badge: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60",
    iconBg: "bg-emerald-100/80 text-emerald-700",
    symbol: "$",
  },
  Health: {
    badge: "bg-rose-50 text-rose-700 ring-1 ring-rose-200/60",
    iconBg: "bg-rose-100/80 text-rose-700",
    symbol: "♥",
  },
  Math: {
    badge: "bg-sky-50 text-sky-700 ring-1 ring-sky-200/60",
    iconBg: "bg-sky-100/80 text-sky-700",
    symbol: "π",
  },
  Everyday: {
    badge: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/60",
    iconBg: "bg-amber-100/80 text-amber-700",
    symbol: "✦",
  },
};

export default function HomeClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const cat = params.get("cat");
    if (q) setQuery(q);
    if (cat && (cat === "All" || (categories as readonly string[]).includes(cat))) {
      setCategory(cat);
    }
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: allCalculators.length };
    for (const c of allCalculators) {
      map[c.category] = (map[c.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCalculators.filter((c) => {
      if (category !== "All" && c.category !== category) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.short.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div>
      <div
        className="animate-enter mx-auto max-w-2xl"
        style={{ "--delay": "90ms" } as React.CSSProperties}
      >
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators — try 'mortgage', 'BMI', 'loan'..."
            aria-label="Search calculators"
            className="w-full rounded-full border border-black/[0.06] bg-white py-3.5 pl-12 pr-5 text-[#1d1d1f] shadow-[0_4px_20px_rgba(0,0,0,0.04)] outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100/80"
          />
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Calculator categories"
        style={{ "--delay": "160ms" } as React.CSSProperties}
        className="animate-enter mt-6 flex flex-wrap justify-center gap-2"
      >
        {["All", ...categories].map((cat) => {
          const active = category === cat;
          const style = categoryStyles[cat];
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-[#1d1d1f] text-white shadow-sm"
                  : "border border-black/[0.06] bg-white/85 text-slate-700 hover:bg-white"
              }`}
            >
              {style && (
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-semibold ${
                    active ? "bg-white/20 text-white" : style.iconBg
                  }`}
                >
                  {style.symbol}
                </span>
              )}
              <span>{cat}</span>
              <span
                className={`text-xs ${active ? "text-white/70" : "text-slate-400"}`}
              >
                {counts[cat] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        {filtered.length} calculator{filtered.length === 1 ? "" : "s"} found
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c, idx) => {
          const style = categoryStyles[c.category];
          return (
            <Link
              key={c.slug}
              href={`/calculators/${c.slug}/`}
              data-reveal=""
              style={{ "--delay": `${(idx % 3) * 70}ms` } as React.CSSProperties}
              className="group flex flex-col justify-between rounded-3xl border border-black/[0.05] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)] transition duration-200 hover:-translate-y-1 hover:border-black/[0.09] hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl text-base font-semibold ${style.iconBg}`}
                  >
                    {style.symbol}
                  </span>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${style.badge}`}
                  >
                    {c.category}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-semibold tracking-tight text-[#1d1d1f] group-hover:text-emerald-700">
                  {c.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  {c.short}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-emerald-600">
                Open tool
                <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-3xl border border-black/[0.05] bg-white p-8 text-center">
          <p className="text-slate-600">
            No calculators match “{query}”. Try a different search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 rounded-full bg-[#f5f5f7] px-4 py-2 text-sm font-medium text-[#1d1d1f] transition hover:bg-slate-200"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
