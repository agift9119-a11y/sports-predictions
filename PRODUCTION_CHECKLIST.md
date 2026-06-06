Production checklist & performance recommendations

Key items
- Ensure `NODE_ENV=production` in the deployment environment.
- Do not expose server-only secrets (`SUPABASE_SERVICE_ROLE_KEY`, PayHero secrets) to the client.

Next.js-specific performance tips
- Favor static rendering (SSG) for marketing pages (landing, pricing, about). Use `export const revalidate = <seconds>` or `getStaticProps`/App Router equivalents.
- For pages that rely on realtime data (dashboard), keep live streams off the initial render and progressively hydrate.
- Use Next/Image for images; use `priority` only for above-the-fold critical images.
- Use dynamic import() for heavy client libraries to reduce initial bundle size.
- Serve long-lived static assets via CDN (Vercel handles this by default).

API & caching
- For idempotent GET endpoints add caching headers:

  // Example: return cached JSON for 60s
  return NextResponse.json(data, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=30" } });

- For POST endpoints that change state, use `Cache-Control: no-store`.

Database and realtime
- Limit payload sizes by selecting only the columns you need in queries.
- Add pagination on list endpoints and infinite-scroll on the client.
- Use server-side filtering/sorting to avoid transferring large datasets.

Bundle & dependencies
- Run `npm run build` and inspect the bundle analyzer if available.
- Remove unused dependencies and prefer lightweight alternatives.

Monitoring & observability
- Add error/reporting tooling (Sentry, Logtail) to capture server errors and API failures.
- Add health checks and uptime monitoring for background jobs (cron routes like `expire-subscriptions`).
