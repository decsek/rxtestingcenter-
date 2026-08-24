import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Rx Testing Center",
  description:
    "Contact Rx Testing Center, an authorized Pearson VUE test administration site in the Greater Boston area.",
  openGraph: {
    title: "Contact — Rx Testing Center",
    description:
      "Contact Rx Testing Center, an authorized Pearson VUE test administration site in the Greater Boston area.",
    url: "/contact",
    siteName: "Rx Testing Center",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16">
      <h1 className="text-3xl sm:text-4xl">Contact</h1>
      <div className="mt-6 max-w-2xl space-y-8">
        <section>
          <h2 className="text-lg">Email</h2>
          <p className="mt-2 text-ink/85">
            <a
              href="mailto:support@rxcaller.com"
              className="font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
            >
              support@rxcaller.com
            </a>
          </p>
        </section>
        <section>
          <h2 className="text-lg">Scheduling</h2>
          <p className="mt-2 text-ink/85">
            To schedule an exam, register directly with your certification
            sponsor and select Rx Testing Center as your test site at checkout.
          </p>
        </section>
        <section>
          <h2 className="text-lg">Address</h2>
          <p className="mt-2 text-ink/85">TODO: street address</p>
        </section>
      </div>
    </div>
  );
}
