Security and secrets guidance

Summary
- This project uses environment variables for all secrets (Supabase keys, PayHero credentials).
- Never commit `.env.local` or any file containing private keys to the repository.

Immediate actions if you've accidentally committed secrets
1. Remove the file from the index and commit:

   git rm --cached .env.local
   git commit -m "chore(secrets): remove .env.local from repository"

2. Rewrite history to purge the secret from past commits (choose one):
   - Recommended (fast): Use the BFG Repo-Cleaner.
     https://rtyley.github.io/bfg-repo-cleaner/
   - Full control: `git filter-repo` (needs to be installed separately).

3. Rotate any exposed credentials immediately (Supabase service role key, PayHero keys).

Notes specific to this repo
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` is a client-safe publishable key. The `SUPABASE_SERVICE_ROLE_KEY` is highly privileged and must be kept server-side only.
- Server-only routes that use `SUPABASE_SERVICE_ROLE_KEY` are under `src/app/api/` — keep that value in the hosting environment (Vercel/Netlify secrets) and never prefix it with `NEXT_PUBLIC_`.
- PayHero credentials (PAYHERO_* env vars) are private — use server API routes for requests that include them.

How to store secrets in deployment (Vercel example)
1. Go to your Vercel project settings -> Environment Variables.
2. Add variables for `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `PAYHERO_ACCOUNT_ID`, `PAYHERO_API_KEY`, etc.
3. Do not add `SUPABASE_SERVICE_ROLE_KEY` as a public variable.

Security checklist
- Ensure `.gitignore` includes `.env*` (this repo already does).
- Search commits for accidental secrets and rotate keys if found.
- Use least-privilege keys for client-side operations (anon key only).
- Set strong passwords and rotate API keys periodically.
