import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — Rx Testing Center",
  description:
    "Rx Testing Center is a family-owned, authorized Pearson VUE test administration site serving the Greater Boston area.",
  openGraph: {
    title: "About — Rx Testing Center",
    description:
      "A family-owned, authorized Pearson VUE test administration site serving the Greater Boston area.",
    url: "/about",
    siteName: "Rx Testing Center",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16">
      <h1 className="text-3xl sm:text-4xl">About Rx Testing Center</h1>
      <div className="mt-6 max-w-2xl space-y-5 text-ink/85">
        <p>
          Rx Testing Center is a family-owned testing center serving the
          Greater Boston area. We are authorized to administer certification
          exams from more than 100 sponsors through Pearson VUE, covering IT,
          cybersecurity, healthcare, finance, and professional licensure.
        </p>
        <p>
          The center recently transitioned to new ownership, and everything
          that made it dependable remains in place: the same experienced staff,
          the same facility, and uninterrupted service for every candidate and
          sponsor we work with.
        </p>
        <p>
          If you are preparing for an exam,{" "}
          <Link
            href="/exams"
            className="font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
          >
            browse the sponsors we administer
          </Link>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
          >
            get in touch
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
