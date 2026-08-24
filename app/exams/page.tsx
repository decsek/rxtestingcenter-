import type { Metadata } from "next";
import { ExamsDirectory } from "@/components/exams-directory";

export const metadata: Metadata = {
  title: "Exams we administer — Rx Testing Center",
  description:
    "Browse the certification sponsors whose exams Rx Testing Center administers via Pearson VUE, from IT and cybersecurity to healthcare and finance.",
  openGraph: {
    title: "Exams we administer — Rx Testing Center",
    description:
      "Browse the certification sponsors whose exams Rx Testing Center administers via Pearson VUE.",
    url: "/exams",
    siteName: "Rx Testing Center",
    type: "website",
  },
};

export default function ExamsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16">
      <h1 className="text-3xl sm:text-4xl">Exams we administer</h1>
      <p className="mt-5 max-w-2xl text-ink/80">
        We administer certification exams from the following sponsors via
        Pearson VUE. To schedule, register with the sponsor and select Rx
        Testing Center at checkout.
      </p>
      <ExamsDirectory />
    </div>
  );
}
