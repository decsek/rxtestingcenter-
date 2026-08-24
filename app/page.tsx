import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rx Testing Center — Authorized Testing in Greater Boston",
  description:
    "Rx Testing Center is an authorized Pearson VUE test administration site serving the Greater Boston area, delivering proctored certification exams for 100+ sponsors.",
  openGraph: {
    title: "Rx Testing Center — Authorized Testing in Greater Boston",
    description:
      "Authorized Pearson VUE test administration site serving the Greater Boston area.",
    url: "/",
    siteName: "Rx Testing Center",
    type: "website",
  },
};

const whyUs = [
  {
    title: "Proctored & secure",
    body: "Every exam is delivered under Pearson VUE proctoring standards in a monitored, distraction-free testing room.",
  },
  {
    title: "Accredited by 100+ certification sponsors",
    body: "We administer exams for hundreds of certification programs, spanning IT, cybersecurity, healthcare, finance, and professional licensure.",
  },
  {
    title: "Convenient Boston-area location",
    body: "Easy to reach from Boston and the surrounding communities, with appointment availability across the working week.",
  },
];

const featured = [
  "Microsoft",
  "AWS",
  "Cisco",
  "CompTIA",
  "Oracle",
  "Google Cloud",
  "IBM",
  "CrowdStrike",
];

export default function Home() {
  return (
    <>
      <section className="mx-auto w-full max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
        <h1 className="text-4xl font-bold sm:text-5xl">Rx Testing Center</h1>
        <p className="mt-4 max-w-xl text-lg text-ink/80">
          Authorized testing in the Greater Boston area
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/exams"
            className="bg-amber px-5 py-2.5 font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-sm"
          >
            Browse exams
          </Link>
          <Link
            href="/contact"
            className="border border-navy/25 px-5 py-2.5 font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-sm"
          >
            Contact us
          </Link>
        </div>
      </section>

      <section className="border-t border-navy/10">
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-16 sm:grid-cols-3">
          {whyUs.map((item) => (
            <div key={item.title}>
              <h2 className="text-lg">{item.title}</h2>
              <p className="mt-3 text-sm text-ink/75">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-navy/10">
        <div className="mx-auto w-full max-w-5xl px-6 py-16">
          <h2 className="text-xl">Featured programs</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {featured.map((name) => (
              <li
                key={name}
                className="border border-ink/15 bg-white px-4 py-1.5 text-sm text-ink/80"
              >
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm">
            <Link
              href="/exams"
              className="font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
            >
              Browse all exam sponsors
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
