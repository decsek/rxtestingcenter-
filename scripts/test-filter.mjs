// Verifies the pure search predicate used by /exams, against the real dataset.
// Run with: node scripts/test-filter.mjs  (relies on Node's TS type-stripping)
import { filterSponsors } from "../lib/filter.ts";
import { sponsors } from "../data/sponsors.ts";

let failures = 0;
function check(label, ok) {
  console.log(`${ok ? "PASS" : "FAIL"}: ${label}`);
  if (!ok) failures++;
}

const withCaps = sponsors.find((s) => /[A-Z]/.test(s.name));
if (!withCaps) {
  console.error("FAIL: no sponsor with an uppercase letter to test against");
  process.exit(1);
}

check(
  "empty query returns the full list",
  filterSponsors(sponsors, "").length === sponsors.length,
);

check(
  `lowercase query "${withCaps.name.toLowerCase()}" matches "${withCaps.name}"`,
  filterSponsors(sponsors, withCaps.name.toLowerCase()).some(
    (s) => s.name === withCaps.name,
  ),
);

check(
  "whitespace-padded query still matches",
  filterSponsors(sponsors, `  ${withCaps.name.toLowerCase()}  `).some(
    (s) => s.name === withCaps.name,
  ),
);

check(
  "nonsense query returns []",
  filterSponsors(sponsors, "zzzzqqqxxjjy").length === 0,
);

if (failures > 0) {
  console.error(`${failures} assertion(s) failed`);
  process.exit(1);
}
console.log("filter tests: all passed");
