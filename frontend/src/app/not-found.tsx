import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center">
      <div className="rounded-3xl border border-black/[0.05] bg-white p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
        <h1 className="text-3xl font-bold tracking-tight text-[#1d1d1f] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-slate-500">
          That calculator does not exist. Try browsing all available calculators.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-[#1d1d1f] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Browse all calculators
        </Link>
      </div>
    </main>
  );
}
