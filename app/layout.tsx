import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rx Testing Center — Authorized Testing in Greater Boston",
  description:
    "Rx Testing Center is an authorized Pearson VUE test administration site serving the Greater Boston area.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="sticky top-0 z-40 border-b border-navy/10 bg-bg/95 backdrop-blur">
          <div className="relative mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-navy"
            >
              Rx Testing Center
            </Link>
            <SiteNav />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-navy/10">
          <div className="mx-auto w-full max-w-5xl px-6 py-8 text-sm text-ink/70">
            © 2026 Rx Testing Center ·{" "}
            <a
              href="mailto:support@rxcaller.com"
              className="underline decoration-ink/30 underline-offset-2 transition-colors hover:text-navy"
            >
              support@rxcaller.com
            </a>{" "}
            · Authorized Pearson VUE test administration site
          </div>
        </footer>
      </body>
    </html>
  );
}
