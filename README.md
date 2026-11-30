# Wayfarer

A React and TypeScript travel atlas by Yevhenii Lymarenko. Browse 24 countries and 75 places in English, Spanish or Ukrainian. Country guides link to city notes, galleries, reviews and trip requests.

## Run locally

Use Node.js 22.16 or newer.

```sh
npm ci
npm run dev
```

Vite prints the local URL. Open a project folder in VS Code and run the commands from its terminal. Useful routes include `/destinations`, `/cities`, `/cities/spain/girona`, `/routes`, `/sights`, `/galleries`, `/profile` and `/plan`.

```sh
npm test
npm run lint
npm run build
npm run preview
```

The generated imagery is served locally. The Lofoten panorama ships in three responsive WebP sizes. Gallery images use responsive WebP assets with language-specific captions. Images enlarge in an accessible dialog with arrow-key navigation and Escape to close.

## Flight search and traveler reviews

Country and city guides hand off flight searches to Google Flights. Check the selected airports and dates there, then book with the airline or agency. Trip requests in Wayfarer are separate planning records.

The `/reviews` page lets visitors browse and write reviews by country. Demo quotes are labeled and use generated portraits. User-submitted reviews display the author's initials.

## Accounts and trip requests

Demo mode runs automatically when the Supabase project URL and publishable key are absent. The demo profile, test reviews and trip requests are stored in the current browser. The example reviews are labeled. The app records trip requests for planning and does not send email, confirm availability, or process payments.

To enable social sign-in and account-backed storage:

1. Create a Supabase project and execute `supabase/schema.sql` in its SQL editor. It defines private per-user trip requests and public reviews with restricted display fields.
2. Enable [Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google), [Facebook](https://supabase.com/docs/guides/auth/social-sign-in/auth-facebook) and [Apple](https://supabase.com/docs/guides/auth/social-sign-in/auth-apple) in Supabase Auth. Set each provider's callback to the one displayed in the dashboard. Store provider credentials in Supabase.
3. Add `http://localhost:5173/profile`, or the exact URL Vite prints plus `/profile`, to the Supabase Auth redirect allow list. Add the production origin plus `/profile` if deploying.
4. Copy `.env.example` to `.env`, fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`, and restart Vite. Use a publishable key only. The hosted authentication service creates accounts on first sign-in and handles the PKCE exchange.

## Deploy

Serve `dist` using clean URLs. For example, map `/cities/spain/girona` to `dist/cities/spain/girona.html`. Serve `404.html` for unknown paths. Set `SITE_URL` in `.env` to the deployed origin before building for canonical URLs, a sitemap and absolute social images.

## Studio edition

The homepage art direction pairs an Italian coastal cover with a local travel film and an Alpine journal feature. The atlas supports a photographic directory, gallery and interactive OpenStreetMap. Daily budgets are illustrative euros per traveler. The planner at /planner saves daily stops and notes. The flight explorer at /flights uses fictional offers and can save a selection. The flight links on destination guides open an external search for current availability. Wayfarer does not issue tickets or take payments.

Without Supabase credentials, saved plans, flight selections, profile edits and review submissions stay in the current browser. To enable accounts, apply the complete supabase/schema.sql, set the public variables in .env.example and configure your app origin and profile callback URLs in Supabase. Enable the desired email, Google, Apple and Facebook providers in Supabase and complete the provider-specific developer registration. Never include provider secrets in VITE variables.

Run npm install and npm run dev using Node 22.16 or newer. Use npm test, npm run lint and npm run build before deployment.
