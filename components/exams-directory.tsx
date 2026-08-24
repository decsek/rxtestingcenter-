"use client";

import { useState } from "react";
import { sponsors } from "@/data/sponsors";
import { filterSponsors } from "@/lib/filter";

export function ExamsDirectory() {
  const [query, setQuery] = useState("");
  const results = filterSponsors(sponsors, query);

  return (
    <div className="mt-8">
      <label htmlFor="sponsor-search" className="sr-only">
        Search sponsors
      </label>
      <input
        id="sponsor-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${sponsors.length} sponsors`}
        autoComplete="off"
        className="w-full max-w-md border border-ink/20 bg-white px-4 py-2.5 text-ink placeholder:text-ink/40"
      />
      <p aria-live="polite" className="mt-3 text-sm text-ink/60">
        Showing {results.length} of {sponsors.length} sponsors
      </p>

      {results.length === 0 ? (
        <p className="mt-8 border border-ink/10 bg-white px-6 py-12 text-center text-ink/70">
          No exams match that search.
        </p>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((s) => (
            <li key={s.slug}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full border border-ink/10 bg-white px-4 py-3 text-sm text-ink transition hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-sm"
              >
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
