# Blockers

## 2026-08-24 — Vercel deployment blocked: no credentials

`npx vercel whoami` reports logged out and `VERCEL_TOKEN` is not set in the
environment. Per policy, `vercel login` was not run because it blocks on
interactive browser OAuth.

Everything else is complete and verified: typecheck, lint, production build,
route/content probes, robots/sitemap, and the filter unit test all pass.

Manual resolution (from the repo root):

```powershell
npx --yes vercel@latest login
npx --yes vercel@latest --prod --yes
```

See `DEPLOY.md` for details.
