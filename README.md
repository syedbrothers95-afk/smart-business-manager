# Smart Business Manager

A multi-tenant business management and accounting SaaS foundation.

## Current milestone
- Next.js + TypeScript application scaffold
- Responsive black-and-gold authentication entry screen
- Supabase email/password sign-up, sign-in, password-reset email and Google OAuth initiation
- Environment variable template

## Requirements
- Node.js 20+
- A Supabase project

## Local setup
1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase Project Settings → API.
3. In Supabase Authentication → URL Configuration, set the site URL to your app URL and add `http://localhost:3000/auth/callback` and `http://localhost:3000/auth/reset-password` to redirect URLs.
4. Enable Google provider in Supabase and configure its OAuth client ID/secret in the Supabase dashboard. Add the Supabase callback URL shown there to Google Cloud Console.
5. Install and run:

```bash
npm install
npm run dev
```

## Required environment variables
See `.env.example`. Never commit real credentials.

## Deployment
Deploy the repository with Vercel, add the same environment variables in Vercel Project Settings, and update the Supabase Site URL and redirect allow-list to the production domain.

## Security notes
Authentication is delegated to Supabase Auth; passwords are not stored by this application. Production database tables, row-level security policies, server-side session enforcement, email delivery settings and automated tests are the next implementation milestone. Do not use this scaffold with real business records until those controls are in place.

## Roadmap
1. Auth callback and protected sessions
2. Tenant/business schema with strict RLS
3. Dashboard and accounting modules
4. Invoices, reports, admin and subscription entitlements
5. Automated security and calculation tests
