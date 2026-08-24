# Rx Testing Center

Marketing site for Rx Testing Center, an authorized Pearson VUE test
administration site in the Greater Boston area. Built with Next.js (App
Router), TypeScript, and Tailwind CSS v4.

## Develop

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Verify

```bash
npx tsc --noEmit
npm run lint
npm run build
node scripts/test-filter.mjs
```

## Sponsor data

`data/sponsors.ts` is generated from the Pearson VUE A-to-Z program list
(https://www.pearsonvue.com/us/en/test-takers/a-to-z-program-list.html):
every program's name and URL, deduplicated, alphabetized, with unique slugs.
