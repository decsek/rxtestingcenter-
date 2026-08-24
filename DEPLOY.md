# Deploying Rx Testing Center

The site is built and fully verified; only deployment requires a credential
that was not available in the build environment. From the repo root, run:

```powershell
npx --yes vercel@latest login
npx --yes vercel@latest --prod --yes
```

The first command opens a browser to authenticate. The second links the
project (accepting defaults) and ships a production deployment, printing the
production URL when it finishes.

After the first deploy, update `siteUrl` in `lib/site.ts` to the real
production domain so canonical/OG URLs, `robots.txt`, and `sitemap.xml`
reference it, then redeploy.
