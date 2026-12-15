"use client";

import { useMemo, useState } from "react";
import {
  CalculatorDef,
  CalcResult,
  defaultValues,
  getCalculator,
  Values,
} from "@/lib/calculators";

function safeCompute(def: CalculatorDef, values: Values): CalcResult {
  try {
    return def.compute(values);
  } catch {
    return {
      primary: "—",
      primaryLabel: "Result",
      lines: [],
      note: "Check your inputs and try again.",
    };
  }
}

export default function CalculatorPanel({ slug }: { slug: string }) {
  const def = getCalculator(slug);
  const [values, setValues] = useState<Values>(() =>
    def ? defaultValues(def) : {}
  );
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () => (def ? safeCompute(def, values) : null),
    [def, values]
  );

  if (!def || !result) return null;

  const set = (id: string, value: string | number) =>
    setValues((prev) => ({ ...prev, [id]: value }));

  const handleReset = () => {
    setValues(defaultValues(def));
  };

  const handleCopy = async () => {
    try {
      const summary = [
        `${def.name}: ${result.primary} (${result.primaryLabel})`,
        ...result.lines.map((l) => `${l.label}: ${l.value}`),
      ].join("\n");
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-black/[0.05] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)] sm:p-7">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#1d1d1f]">
            Enter your values
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-200 hover:text-[#1d1d1f]"
          >
            Reset
          </button>
        </div>
        <div className="space-y-4">
          {def.fields.map((f) => (
            <div key={f.id}>
              <label
                htmlFor={f.id}
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                {f.label}
                {f.unit ? (
                  <span className="ml-1 font-normal text-slate-400">
                    ({f.unit})
                  </span>
                ) : null}
              </label>
              {f.type === "select" ? (
                <select
                  id={f.id}
                  value={String(values[f.id])}
                  onChange={(e) => set(f.id, e.target.value)}
                  className="w-full rounded-2xl border border-black/[0.08] bg-[#f5f5f7]/60 px-3.5 py-2.5 text-[#1d1d1f] outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100/70"
                >
                  {f.options?.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={f.id}
                  type={f.type}
                  value={String(values[f.id])}
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  placeholder={f.placeholder}
                  onChange={(e) => set(f.id, e.target.value)}
                  className="w-full rounded-2xl border border-black/[0.08] bg-[#f5f5f7]/60 px-3.5 py-2.5 tabular-nums text-[#1d1d1f] outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100/70"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        aria-live="polite"
        className="flex flex-col justify-between rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/60 p-6 shadow-[0_8px_30px_rgba(5,150,105,0.07)] sm:p-7"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {result.primaryLabel}
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full border border-black/[0.06] bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 transition hover:bg-white hover:text-[#1d1d1f]"
            >
              {copied ? "Copied!" : "Copy result"}
            </button>
          </div>
          <p className="mt-2 break-words text-3xl font-bold tracking-tight tabular-nums text-[#1d1d1f] sm:text-4xl">
            {result.primary}
          </p>
          <dl className="mt-6 space-y-2.5">
            {result.lines.map((line) => (
              <div
                key={line.label}
                className="flex items-start justify-between gap-4 border-b border-black/[0.06] pb-2.5 text-sm last:border-0"
              >
                <dt className="text-slate-600">{line.label}</dt>
                <dd className="text-right font-semibold tabular-nums text-[#1d1d1f]">
                  {line.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {result.note && (
          <p className="mt-5 rounded-2xl border border-black/[0.04] bg-white/80 px-4 py-2.5 text-sm text-slate-600">
            {result.note}
          </p>
        )}
      </div>

      {result.table && (
        <div className="overflow-x-auto rounded-3xl border border-black/[0.05] bg-white shadow-[0_2px_16px_rgba(0,0,0,0.03)] lg:col-span-2">
          <table className="w-full min-w-[520px] text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-black/[0.06] bg-[#f5f5f7]/70">
                {result.table.headers.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-5 py-3.5 font-semibold text-slate-700"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.table.rows.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-black/[0.04] last:border-0 hover:bg-[#f5f5f7]/40"
                >
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`px-5 py-2.5 ${j === 0 ? "font-medium text-[#1d1d1f]" : "text-slate-600"}`}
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
    </div>
  );
}
