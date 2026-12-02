# {{APP_NAME}}

A mobile-first progressive web app for Burmese-speaking astrologers. It calculates KP natal and horary charts in the browser with Swiss Ephemeris, and it includes numerology, Trisakka, M-Sann, Vargas, Muhurta, Tarot, Sarodaya, a book reader and courses.

The name, logo, pictures and long-form text are original. Short Burmese and English labels follow the functional vocabulary in `docs/PROMPT.md`.

## Licence

AGPL-3.0. Read `LICENSING.md` before you ship this. The Swiss Ephemeris code is AGPL; the Profile screen links to the source at `{{SOURCE_URL}}`.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Node 20 or newer. `npm test` runs the engine, UI and i18n checks. `npm run build` writes `dist/`.

Set the placeholders in `src/config/brand.js` before you publish. Do not put a service-role key in the browser.

## Supabase

Apply `supabase/schema.sql`, `policies.sql` and `functions.sql`. Turn off email confirmation. Deploy the edge functions in `supabase/edge/` with `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `PHONE_HASH_SALT` and `TRIAL_HOURS`.

## Clean room

Do not paste another product's source, bundles, pictures or sentences into this repository. Behaviour is specified in `docs/PROMPT.md`.
