import type { Sponsor } from "@/data/sponsors";

export function filterSponsors(list: Sponsor[], query: string): Sponsor[] {
  const q = query.trim().toLowerCase();
  if (q === "") return list;
  return list.filter((s) => s.name.toLowerCase().includes(q));
}
