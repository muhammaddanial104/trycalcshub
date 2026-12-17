import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trycalcshub.com";

export const metadata: Metadata = {
  title: "TryCalcsHub — Free Online Calculators",
  description:
    "Free online calculators for finance, health, math and everyday life. No sign-up, nothing saved.",
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "TryCalcsHub — Free Online Calculators",
    description:
      "Free online calculators for finance, health, math and everyday life.",
    url: SITE_URL,
    siteName: "TryCalcsHub",
    type: "website",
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
    images: [`${SITE_URL}/og-image.png`],
    title: "TryCalcsHub — Free Online Calculators",
    description:
      "Free online calculators for finance, health, math and everyday life.",
  },
  other: {
    "p:domain_verify": "9fb4e0e7eb35b8cddebf2b8bcfa1d3e7",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <div className="sticky top-3 z-40 mx-auto max-w-6xl px-4">
          <ScrollRevealObserver />
          <header className="flex items-center justify-between rounded-full border border-black/[0.06] bg-white/80 px-5 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-xl">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#1d1d1f]"
            >
              <Logo className="h-8 w-8 shadow-sm rounded-xl" />
              <span>
                Try<span className="text-emerald-600">Calcs</span>Hub
              </span>
            </Link>
            <nav className="flex items-center gap-1 text-sm font-medium text-slate-600">
              <Link
                href="/"
                className="rounded-full px-3 py-1.5 transition hover:bg-black/[0.04] hover:text-[#1d1d1f]"
              >
                All Calculators
              </Link>
              <Link
                href="/calculators/mortgage-calculator/"
                className="hidden rounded-full px-3 py-1.5 transition hover:bg-black/[0.04] hover:text-[#1d1d1f] sm:inline-block"
              >
                Mortgage
              </Link>
              <Link
                href="/calculators/bmi-calculator/"
                className="hidden rounded-full px-3 py-1.5 transition hover:bg-black/[0.04] hover:text-[#1d1d1f] sm:inline-block"
              >
                BMI
              </Link>
            </nav>
          </header>
        </div>

        {children}

        <footer className="mt-16 border-t border-black/[0.06] bg-white/70 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl">
              TryCalcsHub — free online calculators. All calculations run in your
              browser; no data is collected or saved. Results are estimates, not
              financial or medical advice.
            </p>
            <p className="flex shrink-0 items-center gap-4">
              <Link href="/sitemap/" className="text-slate-600 hover:text-emerald-600">
                Sitemap
              </Link>
              <Link href="/" className="text-slate-600 hover:text-emerald-600">
                Home
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
