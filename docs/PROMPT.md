# BUILD PROMPT — Burmese KP Astrology Web App (clean-room rebuild, v2)

> Working title: `{{APP_NAME}}` · Audience: Kxant + Cursor (Agent mode) · Language of the product: Burmese (default) + English
> Observation date of the reference app: 2 Dec 2026. Everything tagged **[OBSERVED]** was seen on the live reference in a premium-unlocked session. Everything tagged **[DESIGNED]** was not seen and is a recommended design. **[PENDING OBSERVATION]** marks the few spots that could not be seen on the reference; build them from the **[DESIGNED]** default and mark them in `DECISIONS.md`.

---

## §0 How to use this prompt (read this first)

1. **Put this file in the project** as `docs/PROMPT.md`. Cursor can then read any section with `@docs/PROMPT.md`.
2. **Create project rules.** Copy §1 (mission and non-negotiable rules) plus the block between `<!-- BEGIN MASTER CONTEXT -->` and `### §9.8 `HoraryQuestionBank` — `public/data/horary-questions.json` (260 questions) [OBSERVED count and mapping idea; own text]
```json
{ "version":1, "count":260,
  "categories":[
    {"id":"general","order":1,"observed":true,"title":{"my":"အထွေထွေ","en":"General"},"count":20},
    {"id":"health","order":2,"observed":true,"title":{"my":"ကျန်းမာရေး","en":"Health"},"count":22},
    {"id":"marriage","order":3,"observed":true,"title":{"my":"အိမ်ထောင်ရေး","en":"Marriage"},"count":24},
    {"id":"character","order":4,"observed":true,"title":{"my":"လူပုဂ္ဂိုလ်နှင့်စရိုက်","en":"Person and character"},"count":14},
    {"id":"family","order":5,"observed":true,"title":{"my":"မိသားစု","en":"Family"},"count":18},
    {"id":"new-business","order":6,"observed":true,"title":{"my":"လုပ်ငန်းအသစ် စတင်ခြင်း","en":"Starting a business"},"count":16},
    {"id":"business-type","order":7,"observed":true,"title":{"my":"လုပ်ငန်းအမျိုးအစား ရွေးချယ်ခြင်း","en":"Choosing a line of business"},"count":14},
    {"id":"profit","order":8,"observed":true,"title":{"my":"အမြတ်အစွန်းနှင့် ဝင်ငွေ","en":"Profit and income"},"count":18},
    {"id":"job","order":9,"observed":false,"title":{"my":"အလုပ်အကိုင်","en":"Job and career"},"count":22},
    {"id":"education","order":10,"observed":false,"title":{"my":"ပညာရေး","en":"Education"},"count":16},
    {"id":"travel","order":11,"observed":false,"title":{"my":"နိုင်ငံခြားခရီး","en":"Travel and abroad"},"count":14},
    {"id":"property","order":12,"observed":false,"title":{"my":"အိမ်ခြံမြေ","en":"Property"},"count":14},
    {"id":"vehicle","order":13,"observed":false,"title":{"my":"ယာဉ်","en":"Vehicle"},"count":8},
    {"id":"legal","order":14,"observed":false,"title":{"my":"အမှုအခင်း","en":"Legal matters"},"count":12},
    {"id":"lost","order":15,"observed":false,"title":{"my":"ပျောက်ဆုံးပစ္စည်း","en":"Lost items"},"count":10},
    {"id":"children","order":16,"observed":false,"title":{"my":"သားသမီး","en":"Children"},"count":10},
    {"id":"spiritual","order":17,"observed":false,"title":{"my":"ဘာသာရေးနှင့် ယတြာ","en":"Faith and remedies"},"count":8} ],
  "questions":[
    { "id":"job-001","categoryId":"job","order":1,
      "text":{"my":"အလုပ်ရမလား၊ ဘယ်တော့လဲ?","en":"Will I get the job, and when?"},
      "primaryHouse":10,"supportHouses":[2,6,10,11],"obstructHouses":[5,8,12],
      "subjectHouse":null,"timing":true,"tags":["job","timing"] },
    { "id":"marriage-001","categoryId":"marriage","order":1,
      "text":{"my":"<own-written>","en":"<own-written>"},
      "primaryHouse":7,"supportHouses":[2,7,11],"obstructHouses":[1,6,10],"subjectHouse":null,"timing":true,"tags":["marriage"] } ] }
```
- The 17 category counts sum to **260** (`Σcount == count == questions.length`). The first eight categories and their order are observed; categories 9–17 are our own (the reference's list was cut off after the eighth).
- **Default house sets by category** (own, classical KP; each question may override): job `S[2,6,10,11] O[5,8,12]` (observed example) · marriage `S[2,7,11] O[1,6,10]` · health `S[1,5,11] O[6,8,12]` · education `S[4,9,11] O[3,6,8,12]` · travel/abroad `S[3,9,12] O[2,4,11]` · property `S[4,11,12] O[3,5,10]` · vehicle `S[4,11] O[3,8,12]` · legal `S[6,11] O[5,8,12]` · lost items `S[2,11] O[6,8,12]` · children `S[2,5,11] O[1,4,10]` · profit/new-business/business-type `S[2,6,10,11] O[5,8,12]` · family `S[2,4,11] O[3,6,12]` · general `S[1,11] O[6,8,12]` · character `S[1,5,10] O[6,8,12]` · spiritual `S[5,9,12] O[3,6,8]`.
- **Validation tests (P6)**: count 260 · unique ids · categories exist and counts match · every house ∈ 1..12 · `supportHouses` non-empty and disjoint from `obstructHouses` · `primaryHouse ∈ supportHouses` · both `text.my`/`text.en` non-empty, no two identical `text.my` · no text equals a known reference string (CI blocklist file `tests/fixtures/no-copy-blocklist.txt`).
- Search index: `normalize(text.my + ' ' + text.en + ' ' + category.title)`, Unicode NFC, lowercase for Latin; match = all query tokens are substrings.

### §9.9 `HoraryVerdict` (golden chart as horary chart, question `job-001`; algorithm §26.9b)
```json
{ "questionId":"job-001","number":1,"range":249,"radical":true,
  "checks":[{"id":"ascDegree","pass":true},{"id":"moonCondition","pass":true},{"id":"rulingAgreement","pass":true}],
  "primaryHouse":10,"cuspSub":{"star":"Sa","sub":"Ju"},
  "signification":{"L1":[12],"L2":[2],"L3":[],"L4":[2,11]},
  "supportScore":5,"obstructScore":4,"verdict":"mixed",
  "timing":[{"lord":"Ju","level":"bhukti","startMs":0,"endMs":0}],
  "rationale":[{"step":1,"id":"sincerity"},{"step":2,"id":"houses"},{"step":3,"id":"cuspSub"},{"step":4,"id":"verdict"},{"step":5,"id":"timing"}] }
```
(`checks`, `radical` and `timing` values in this example are illustrative; **only** `cuspSub`, `signification`, `supportScore`, `obstructScore`, `verdict` are golden.)

### §9.10 `TopicDefinition`, `ReadingResult`, `EbookExportSpec`
```json
{ "topic":{ "id":"career","order":3,"title":{"my":"အလုပ်အကိုင်နှင့်ဓနဉစ္စာ","en":"Career and wealth"},"premium":true,
    "sections":[ {"id":"career.wealth-level","order":1,"title":{"my":"ချမ်းသာကြွယ်ဝမှုအဆင့်အတန်း","en":"Level of prosperity"}} ] },
  "reading":{ "topicId":"career","chartId":"c1",
    "sections":[ {"id":"career.wealth-level","title":"ချမ်းသာကြွယ်ဝမှုအဆင့်အတန်း","textKey":"career.wealth.mid","variant":1,
                  "paragraphs":["<own text>"],"reasons":[{"kind":"cuspSub","house":2,"planet":"Me"},{"kind":"signifies","planet":"Me","houses":[2,11]}]} ] },
  "ebook":{ "kind":"natal","coverColor":"#4f46e5","paper":"A5","title":"KP ဇာတာဟောစာတမ်း","owner":"John Smith",
            "meta":{"date":"2000-01-01","time":"10:00:00","place":"Yangon, Myanmar"},
            "include":{"charts":true,"tables":true,"dasha":true,"topics":["career"]},"fileName":"john-20000101-kp-natal" } }
```
`kind ∈ natal|horary|trisakka|topic`; `topics` empty = all 13. The 13 topic ids: `appearance, health, career, lottery, home, vehicle, education, marriage, children, travel, rectification, gemstone, success` (order = §13.2). Each topic has 3–5 sections in `public/data/kp-topics.json`.

### §9.11 `SavedChart` and `TarotSpreadResult`
```json
{ "saved":{ "id":"uuid","module":"kp-natal","name":"John","input":{"date":"2000-01-01","time":"10:00:00","tz":6.5,"lat":16.8409,"lon":96.1735,"city":"Yangon, Myanmar","ayanamsa":"kp-new"},
            "extra":{"horaryNumber":null,"range":null,"questionId":null},"createdAt":0,"updatedAt":0,"deletedAt":null,"synced":false },
  "tarotMonths":{ "spreadId":"twelve","question":null,"source":"ai|static",
    "cards":[{"position":"m1","labelMy":"လ 1","cardId":17,"reversed":false}],
    "items":[{"position":"m1","title":"လ 1 · Star (မျှော်လင့်ချက်)","paragraph":"<own text>"}] } }
```

<!-- END MASTER CONTEXT -->` (§2–§9) into `.cursor/rules/00-master.mdc` with front-matter `alwaysApply: true`. It holds the non-negotiables, the stack, the design tokens, the component inventory, the router, the i18n dictionary and the data shapes. Cursor then applies it to every message.
3. **Feed it phase by phase.** Section §29 has 15 phase prompts (P1…P15). Each is self-contained: paste one phase, let Cursor build it, run its acceptance checklist, commit, then paste the next. Phases refer to the detailed screen/engine specs (§10–§28) by section number; Cursor should open them with `@docs/PROMPT.md`.
4. **Never skip the checklists.** The engine phases (P3, P4) have numeric reference values computed independently; the UI phases have label-for-label checklists taken from the live reference.
5. **When something is missing**, do not stop and ask. Use the **[DESIGNED]** default, write the choice into `DECISIONS.md`, keep going.
6. **Pending observation.** The browser passes (Runs 1–5) are complete. The few items still marked `[PENDING OBSERVATION]` (listed in §31) were never visible on the reference; build them from the **[DESIGNED]** default. If Kxant later observes more, update only the relevant spec in `docs/PROMPT.md`, then re-run the affected phase.

## §1 Mission and non-negotiable rules

**Mission.** Build `{{APP_NAME}}`, a mobile-first progressive web app for Burmese-speaking astrologers: a **KP (Krishnamurti Paddhati) astrology workbench** (natal + horary charts computed in the browser with Swiss Ephemeris, 12 result tabs, 13 topic readings, Ebook export) plus **Numerology, Trisakka (Vedic) charts, M-Sann (Myanmar traditional), Vargas (20 divisional charts), Muhurta, Tarot and Sarodaya**, a **books library with an in-app PDF reader**, **courses**, **notifications**, a **wallet and plan system** (per-module Premium plans, top-up, a Telegram-bot-confirmed N-hour trial) and **Supabase accounts**. It has the same screens, flows, labels, structure and feel as the reference app *AstroK Pro*, but every line of code, every image, every icon, the name, the logo and the long-form text are **new and original**.

**Non-negotiable rules** (apply to every message, every phase):

1. **Clean room.** Never fetch, read, copy, translate or paraphrase the reference app's source, minified bundle, repository code or assets. This document describes behaviour and layout only. Write all code yourself.
2. **Own branding and assets.** Use the placeholders `{{APP_NAME}}`, `{{APP_VERSION}}`, `{{TELEGRAM_CHANNEL_URL}}`, `{{TELEGRAM_BOT_USERNAME}}`, `{{SUPPORT_CONTACT}}`, `{{SOURCE_URL}}`, `{{KEY_PREFIX}}` (redeem-key prefix, §24.6). They live in `src/config/brand.js` only. Never hard-code "AstroK", its Telegram channel, its bot handle, its teacher names, its logo or its background photo. Own logo = inline SVG. Own tile art, own background (royalty-free or generated), own book covers, own tarot art (own or public-domain, licence in `ASSETS.md`).
3. **Own words.** Short UI labels listed in this document (the Burmese and English labels in §8) may be reused as-is — they are functional vocabulary. All long-form text (welcome paragraph, reading paragraphs, tarot meanings, numerology interpretations, yoga explanations, course/book descriptions, FAQ, notification bodies) must be **written fresh**. Never reproduce the reference's sentences.
4. **AGPL.** `@swisseph/browser` is **AGPL-3.0**. If you ship it, the whole app must be offered under AGPL-3.0 with source available to every user. Add `LICENSE` (AGPL-3.0 text), `LICENSING.md` (plain-language explanation and the alternative: buy the Swiss Ephemeris commercial licence from Astrodienst), a visible **"Source code"** link in Profile → About pointing to `{{SOURCE_URL}}`, and keep the NOTICE for third-party licences. Never silently ship AGPL code in a closed app.
5. **Tags.** Keep the `[OBSERVED]` / `[DESIGNED]` / `[PENDING OBSERVATION]` tags in `docs/PROMPT.md`. In code, put the tag in a comment on any rule table that is not authoritative (e.g. `// [DESIGNED] verify with Kxant's books`). Every rule table lives in `public/data/*.json`, never hard-coded in logic.
6. **Engine purity.** Astrology maths lives in `src/engine/` and never touches the DOM. The UI never does astronomy. The engine returns **ids and numbers, never display strings**.
7. **Everything is testable.** No phase is done until its acceptance checklist passes with `npm test` and `npm run build`.
8. **No frameworks.** Vite 7 + vanilla JavaScript ES modules + plain CSS custom properties. No React/Vue/Svelte, no Tailwind.
9. **Security.** RLS on every table; no `service_role` key in the browser; the trial can only be granted by the server; payments are never trusted from the client; user text is escaped (no raw `innerHTML` with user input).
10. **Accessibility and Burmese typography.** Unicode Burmese only (never Zawgyi). Line-height ≥ 1.7 for Burmese text. Visible focus rings, ≥ 44px touch targets, `prefers-reduced-motion` respected.


<!-- BEGIN MASTER CONTEXT -->

## §2 Product facts (observed summary)

**Shape [OBSERVED].** A hash-routed single-page PWA with a **phone-width column**: on a 1920px desktop the column is only **~320–340px** wide (do not build a wide desktop layout); on phones it fills the screen minus 16px padding. Home has a full-bleed photo (bodhi leaves + golden pagoda) under a translucent white veil; every other screen is a flat light page `#f5f9ff` with a sticky white header. Cards are large, rounded and white; primary buttons are indigo→purple gradients; tab/chip rows scroll horizontally; many screens end in a **fixed bottom CTA**. Slow calculations show a circular indigo spinner with a Burmese caption (5–25 s on the reference; yours should be faster). Tarot, Sarodaya and part of Muhurta are **separate mini-apps in iframes with their own styling**.

**Modules [OBSERVED], home grid order (2 columns × 5 rows):**

| # | Hash | Burmese | English | Premium plan tab |
|---|---|---|---|---|
| 1 | `#entry` | KP စနစ် | KP System | KP နက္ခတ် |
| 2 | `#numerology` | ဂဏန်းဗေဒင် | Numerology | ဂဏန်းဗေဒင် |
| 3 | `#trisakka` | တြိစက္ကဇာတာ | Trisakka Chart | တြိစက္က |
| 4 | `#msann` | M-Sann | M-Sann | မြန်မာ့ရိုးရာ |
| 5 | `#muhurat` | မုဟုတ္တ | Muhurat | မုဟုတ္တ |
| 6 | `#tarot` | တားရော့ | Tarot | တားရော့ |
| 7 | `#sarodaya` | သရောဒယ | *(untranslated in EN)* | — |
| 8 | `#vargas` | ဝဂ္ဂစက်များ | Varga Charts | — (see §17) |
| 9 | `#books` | ဗေဒင်စာအုပ်များ | Astrology Books | per-book price |
| 10 | `#courses` | သင်တန်း | Courses | — |

Other hashes: `#home`, `#calculating`, `#plans` (plans **and** top-up share it), `#profile` (also the login/sign-up form), `#notifications`. Also observed: `#key`. Designed additions: `#result/:id`, `#readings/:id`, `#horary-questions`, `#book/:id`, `#course/:id`.

**Money and plans [OBSERVED].** Wallet in MMK ("💵 0 ကျပ်" / "MMK 0"). Six plan tabs (KP, Trisakka, Myanmar traditional, Numerology, Muhurta, Tarot). Per-use price example on numerology: **500 ကျပ် per calculation** or the module's Premium plan. Premium sessions show a green line "✓ … Premium အသုံးပြုနေပါသည် (အကန့်အသတ်မရှိ)" and the plan card shows "✓ လက်ရှိအသုံးပြုနေသော Plan". Plan prices were not captured → **[PENDING OBSERVATION]**.

**Trial [OBSERVED].** Plans row "🎁 …အစမ်းသုံးရယူရန် ›" → opens a Telegram bot deep link (`https://t.me/<bot>?start=checkout_<uuid>`). After `/start` the bot confirms; then the app shows a notification that the trial is on. The reference trial is **72 hours** (the notification says "၃ ရက်" = 3 days, although the old row label and the bot sentence still say 1 hour — an inconsistency in the reference). **There is no countdown UI.** Trial is **one per phone number**. Build it as an **N-hour configurable trial** (`TRIAL_HOURS`, default 72) and generate every sentence from that number.

## §3 Stack, repository layout and conventions

**Stack [PUBLIC-STRUCTURE]**: Vite 7 · vanilla ES modules · `@supabase/supabase-js` v2 · `@swisseph/browser` (AGPL-3.0, Moshier built-in) · `pdfjs-dist` (book reader) · `qrcode` (top-up QR). Dev: `node --test`, `playwright` (smoke), no other test framework. Fonts self-hosted (`@fontsource/noto-sans-myanmar`, `@fontsource/padauk`, `@fontsource/inter`). Node 20+, ESM only.

```
/
├─ index.html  vite.config.js  package.json  .env.example
├─ LICENSE  LICENSING.md  NOTICE  ASSETS.md  DECISIONS.md  README.md
├─ .cursor/rules/00-master.mdc
├─ docs/PROMPT.md
├─ .github/workflows/deploy-pages.yml
├─ public/
│  ├─ manifest.webmanifest  sw.js  .nojekyll  icons/  img/ (own bg, tiles, covers)
│  ├─ data/                       ← ALL editable rule tables (JSON)
│  │   plans.json  books.json  courses.json  cities.json  myanmar-townships.json
│  │   kp-topics.json  readings/{topic}.{my,en}.json  horary-questions.json
│  │   numerology.{my,en}.json  yogas.json  vargas.json  muhurta-ceremonies.json
│  │   tarot.json  tarot-spreads.json  sarodaya.rules.json  msann.rules.json
│  │   significator-methods.json
│  └─ tarot-app/ sarodaya-app/ muhurta-app/   ← optional iframe mini-apps (own code)
├─ src/
│  ├─ main.js
│  ├─ config/    brand.js  env.js  constants.js  features.js
│  ├─ core/      router.js  store.js  i18n.js  dom.js  format.js  storage.js  errors.js  bus.js
│  ├─ services/  supabase.js  auth.js  charts-repo.js  wallet.js  entitlements.js
│  │             notifications.js  trial.js  geo.js  books-repo.js  ebook.js
│  ├─ engine/    (pure) ephemeris.js  worker.js  time.js  zodiac.js  kp-tables.js  kp-chart.js
│  │             kp-dasha.js  kp-significators.js  kp-methods.js  kp-ruling.js  kp-aspects.js
│  │             kp-fortune.js  kp-transit.js  kp-horary.js  kp-readings.js  vargas.js
│  │             dignity.js  shadbala.js  yogas.js  numerology.js  myanmar-calendar.js
│  │             msann.js  muhurta.js  panchang.js  tarot.js  sarodaya.js
│  ├─ charts/    east-indian.js  north-indian.js  south-indian.js  circular.js  bengali.js
│  │             chart-model.js  chart-themes.js  index.js
│  ├─ ui/        (components, §6)
│  ├─ screens/   home.js  entry.js  horary.js  calculating.js  result/*.js  readings.js
│  │             numerology.js  trisakka/*.js  msann/*.js  vargas.js  muhurat/*.js
│  │             tarot.js  sarodaya.js  books.js  reader.js  courses.js  plans.js
│  │             notifications.js  profile.js  location-picker.js
│  ├─ styles/    tokens.css  base.css  layout.css  components.css  screens.css  print.css
│  └─ i18n/      my.json  en.json
├─ supabase/     schema.sql  policies.sql  functions.sql  seed.sql  edge/telegram-webhook.ts
└─ tests/        engine-*.test.mjs  fixtures/*.json  ui-*.test.mjs  e2e/*.spec.mjs
```

**Conventions.** One default export per screen module: `export async function mount(root, ctx)` returning `{ unmount() }`. Components are functions `Name(props) → HTMLElement`. All data fetches go through `services/*`. `store` is a tiny observable (`get/set/subscribe`). Persist `kpc:lang`, `kpc:chartStyle`, `kpc:chartTheme`, `kpc:ayanamsa`, `kpc:city`, `kpc:welcome` in `localStorage`. Dates in UI: `DD/MM/YYYY`; times `HH:MM:SS` 24h by default. Burmese numerals only where stated.

## §4 Design tokens (complete `src/styles/tokens.css`)

Palette values marked **[OBSERVED]** were read from the live reference; other values are close, original choices.

```css
:root{
  /* ---- brand palette ---- */
  --indigo-50:#eef2ff;  --indigo-100:#e0e7ff; --indigo-200:#c7d2fe;
  --indigo-500:#6366f1; --indigo-600:#4f46e5;  /* [OBSERVED] accent */
  --indigo-700:#4338ca; --indigo-800:#3730a3;
  --purple-600:#7c3aed; --purple-700:#6d28d9;  /* gradient partner for primary buttons */
  --gold:#e8c06a;       /* [OBSERVED] */
  --gold-line:rgba(232,192,106,.55);
  --navy-1:#1e2a6b;     /* [OBSERVED] modal gradient start */
  --navy-2:#162258;
  --navy-3:#0f1b4d;     /* [OBSERVED] modal gradient end */

  /* ---- surfaces ---- */
  --bg-page:#f5f9ff;    /* [OBSERVED] inner screens */
  --surface:#ffffff;
  --surface-2:#f8faff;
  --surface-tint:#eef2ff;
  --line:#e3e8f5;
  --line-strong:#cfd7ee;
  --glass:rgba(255,255,255,.62);
  --glass-strong:rgba(255,255,255,.80);
  --glass-border:rgba(255,255,255,.70);
  --veil:rgba(255,255,255,.28);          /* [OBSERVED] translucent white over the photo */
  --scrim:rgba(8,12,30,.60);             /* modal overlay */

  /* ---- text ---- */
  --text:#1e2a4a;       /* [OBSERVED] */
  --text-dim:#5b6685;
  --text-faint:#8d97b5;
  --on-primary:#ffffff;
  --on-gold:#2a2205;

  /* ---- semantic ---- */
  --ok:#16a34a;  --ok-bg:#ecfdf5;  --ok-line:#a7f3d0;      /* active dasha card, "✓ Premium" line */
  --warn:#d97706; --warn-bg:#fffbeb;
  --danger:#dc2626; --danger-bg:#fef2f2;
  --retro:#d62f2f;                       /* retrograde planets in charts and tables */
  --info:#2563eb; --info-bg:#eff6ff;

  /* ---- module accents (course groups, headers) ---- */
  --grp-violet:#7c3aed; --grp-blue:#2563eb; --grp-orange:#f97316;   /* [OBSERVED] course outline colours */
  --muhurat-head-1:#3b1d6e; --muhurat-head-2:#5b2a9a;             /* dark-purple header card */
  --muhurat-k-purple:#6d28d9; --muhurat-k-brown:#92400e; --muhurat-k-blue:#1d4ed8; /* stacked card headers */
  --parchment:#fbf3e0; --parchment-ink:#3b2a14; --parchment-line:#e2cfa6;   /* Vargas result theme */
  --tarot-1:#2e1065; --tarot-2:#4c1d95; --tarot-3:#6d28d9;         /* tarot purple */
  --beige:#f3ecdc;                                                 /* Sarodaya default controls */

  /* ---- gradients ---- */
  --grad-primary:linear-gradient(135deg,var(--indigo-600) 0%,var(--purple-600) 100%);
  --grad-primary-press:linear-gradient(135deg,var(--indigo-700) 0%,var(--purple-700) 100%);
  --grad-modal:linear-gradient(170deg,var(--navy-1) 0%,var(--navy-3) 100%);
  --grad-gold:linear-gradient(180deg,#f1cf84 0%,var(--gold) 100%);
  --grad-muhurat:linear-gradient(135deg,var(--muhurat-head-1),var(--muhurat-head-2));

  /* ---- radius ---- */
  --r-xs:6px; --r-sm:10px; --r-md:14px; --r-lg:18px; --r-xl:24px; --r-pill:999px;
  /* tiles on Home: --r-md (14–16px observed). cards: --r-lg. modal: 16px. */

  /* ---- elevation ---- */
  --sh-1:0 1px 2px rgba(30,42,74,.06);
  --sh-2:0 4px 14px rgba(30,42,74,.08);
  --sh-3:0 10px 30px rgba(30,42,74,.12);
  --sh-btn:0 8px 20px rgba(79,70,229,.32);
  --sh-nav:0 10px 30px rgba(30,42,74,.18);
  --sh-modal:0 28px 70px rgba(5,10,40,.55);

  /* ---- glass ---- */
  --blur:12px; --blur-strong:20px;

  /* ---- layout [OBSERVED widths] ---- */
  --col-max:340px;        /* centred column on desktop (320–340 observed) */
  --pad-x:16px;
  --header-h:56px;
  --nav-w:235px; --nav-h:56px; --nav-gap:12px;     /* Home floating nav ≈ 235px */
  --subnav-h:52px;                                  /* per-tool bottom sub-nav */
  --cta-h:52px; --cta-bar-h:72px;                   /* fixed bottom CTA */
  --tile-h:112px; --grid-gap:10px;
  --modal-w:220px;                                  /* welcome modal ≈ 220px */
  --field-h:48px; --btn-h:52px; --chip-h:34px; --tab-h:40px;
  --z-header:20; --z-nav:30; --z-cta:25; --z-modal:100; --z-toast:120;

  /* ---- type ---- */
  --font-my:'Noto Sans Myanmar','Padauk','Myanmar Text',system-ui,sans-serif;
  --font-en:'Inter','Noto Sans Myanmar',system-ui,sans-serif;
  --fs-2xs:10px; --fs-xs:11px; --fs-sm:12.5px; --fs-md:14px; --fs-lg:16px; --fs-xl:19px; --fs-2xl:24px;
  --fw-reg:400; --fw-med:500; --fw-bold:700;
  --lh-my:1.75; --lh-en:1.45; --lh-tight:1.3;
  --ls-eyebrow:.22em;

  /* ---- spacing ---- */
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:20px; --s-6:28px; --s-7:40px;

  /* ---- motion ---- */
  --t-fast:120ms; --t-med:200ms; --t-slow:360ms; --ease:cubic-bezier(.2,.7,.2,1);
}
@media (prefers-reduced-motion:reduce){:root{--t-fast:0ms;--t-med:0ms;--t-slow:0ms}}
```

### §4.1 Chart theme token sets (4 themes — names **[OBSERVED]**: Classic / Midnight / Lavender / Emerald; values **[DESIGNED]**)
The theme dropdown sits on KP tab "ဇာတာ ၁" and on the Vargas/Trisakka chart cards. A theme only recolours the **chart card and SVG**; the app chrome stays the same. **[PENDING OBSERVATION]**: whether the same four themes also exist as an app-wide setting.

```css
.chart-theme-classic  {--c-bg:#ffffff;--c-card:#ffffff;--c-line:#1e2a4a;--c-line-soft:#aab4d0;--c-text:#1e2a4a;--c-dim:#6b7391;
                       --c-planet:#1e2a4a;--c-retro:#d62f2f;--c-lagna-fill:#eef2ff;--c-moon:#4f46e5;--c-asc:#4f46e5;--c-house-no:#8d97b5;--c-accent:#4f46e5}
.chart-theme-midnight {--c-bg:#0f1b4d;--c-card:#162258;--c-line:#8aa0ff;--c-line-soft:#3a4a9a;--c-text:#e8ecff;--c-dim:#9fb0ff;
                       --c-planet:#ffffff;--c-retro:#ff7b7b;--c-lagna-fill:#1e2a6b;--c-moon:#e8c06a;--c-asc:#e8c06a;--c-house-no:#7d8fe0;--c-accent:#e8c06a}
.chart-theme-lavender {--c-bg:#f6f1ff;--c-card:#fbf8ff;--c-line:#6d28d9;--c-line-soft:#cdb8f5;--c-text:#3b0764;--c-dim:#7e5bb5;
                       --c-planet:#4c1d95;--c-retro:#c026d3;--c-lagna-fill:#ede9fe;--c-moon:#7c3aed;--c-asc:#6d28d9;--c-house-no:#a78bfa;--c-accent:#7c3aed}
.chart-theme-emerald  {--c-bg:#f0fdf4;--c-card:#f7fffa;--c-line:#047857;--c-line-soft:#a7d8c2;--c-text:#064e3b;--c-dim:#3f7f68;
                       --c-planet:#065f46;--c-retro:#b91c1c;--c-lagna-fill:#d1fae5;--c-moon:#059669;--c-asc:#047857;--c-house-no:#6fb89a;--c-accent:#059669}
```
The Vargas result uses a separate cream **parchment** look **[OBSERVED]**: `--c-bg:var(--parchment); --c-text:var(--parchment-ink); --c-line:#8b6b32`.

## §5 Base CSS and layout primitives (`base.css`, `layout.css`)

```css
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;font-family:var(--font-my);line-height:var(--lh-my);color:var(--text);background:var(--bg-page)}
html[lang="en"]{font-family:var(--font-en);line-height:var(--lh-en)}
body{margin:0;min-height:100dvh;overflow-x:hidden}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none;padding:0}
:focus-visible{outline:3px solid color-mix(in srgb,var(--indigo-600) 55%,transparent);outline-offset:2px;border-radius:var(--r-sm)}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.col{width:min(100% - 2*var(--pad-x),var(--col-max));margin-inline:auto}      /* phone column everywhere */
.screen{min-height:100dvh;background:var(--bg-page);padding-bottom:calc(var(--subnav-h) + var(--nav-gap) + 24px + env(safe-area-inset-bottom))}
.screen.has-cta{padding-bottom:calc(var(--cta-bar-h) + var(--subnav-h) + 24px + env(safe-area-inset-bottom))}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--sh-2);padding:var(--s-4)}
.glass{background:var(--glass);-webkit-backdrop-filter:blur(var(--blur)) saturate(140%);backdrop-filter:blur(var(--blur)) saturate(140%);border:1px solid var(--glass-border);border-radius:var(--r-lg);box-shadow:var(--sh-2)}
@supports not (backdrop-filter:blur(1px)){.glass{background:rgba(255,255,255,.9)}}
.hscroll{display:flex;gap:var(--s-2);overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity}
.hscroll::-webkit-scrollbar{display:none}
.table-wrap{overflow-x:auto;border-radius:var(--r-md);border:1px solid var(--line)}
.table-wrap table{border-collapse:collapse;min-width:100%;font-size:var(--fs-sm)}
.table-wrap th{background:var(--indigo-50);color:var(--indigo-800);font-weight:var(--fw-bold);text-align:left;white-space:nowrap}
.table-wrap th,.table-wrap td{padding:8px 10px;border-bottom:1px solid var(--line)}
.table-wrap tbody tr:nth-child(even){background:var(--surface-2)}
.num{font-variant-numeric:tabular-nums}
.retro{color:var(--retro)}
```
Rules: never horizontal-scroll the page (only `.hscroll` and `.table-wrap`); long Burmese strings use `overflow-wrap:anywhere`; Burmese never gets negative letter-spacing; the Latin eyebrow style is `font-size:var(--fs-2xs);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;color:var(--gold)`.

## §6 Component inventory (`src/ui/`)

Each is a function returning an element (or `{el, update}`); all take an `aria`/`label` prop. **State** column lists the states Cursor must implement and test.

| Component | Props | States | Used by |
|---|---|---|---|
| `Icon(name,size)` | name ∈ back, close, bell, wallet, card, user, home, camera, doc, search, chevron-down, chevron-right, chevron-up, clock, calendar, pin, key, gift, book, download, refresh, check, cross, lock, sparkle, eye, eye-off, plus, minus, grid, swap | — | everywhere (own SVG set, stroke 1.8px) |
| `Logo()` | size | — | Home profile card, modal, login |
| `AppHeader({title,subtitle,onBack,accountChip})` | sticky white bar: round back button (left), centred bold indigo title with subtitle under it, right "ဝင်ရန်" pill (aria "အကောင့်") or account-initial chip | signed-out / signed-in; back hidden on Home | all inner screens |
| `SubNav({items,active})` | per-tool bottom bar (floating pill, 3–4 items icon+label): တွက်ရန် / Plans / Key ထည့်ရန် etc. | active underline indigo | tool screens |
| `HomeNav()` | floating pill ≈235px: မူလ/Home, ငွေဖြည့်ရန်/Top Up, ပရိုဖိုင်/Profile | active underline indigo | Home |
| `LangPills()` | "🇲🇲 မြန်မာ" / "🇬🇧 English" translucent pills | active brighter | Home only |
| `BalancePill()` | "💵 {n} ကျပ်" / "MMK {n}" | loading, signed-out (0) | Home, Plans header |
| `BellButton()` | bell + count badge | 0 / n≥1 / 99+ | Home |
| `ProfileCard()` | avatar (initial, indigo ring, camera badge), ✦ + name, tagline, version pill | signed-out/in | Home |
| `Tile({icon,label,href,locked})` | glass tile with illustrated icon above small navy label | pressed, focus, locked | Home |
| `Modal({title,onClose,children})` | scrim + centred card, focus trap, `Esc` | open/closed | location picker, top-up, trial, reader |
| `WelcomeModal()` | §10.2 | shown/dismissed | Home |
| `Button({variant,loading,disabled,icon,full})` | variants: primary (gradient), secondary (white+indigo border), gold, ghost, danger | default/hover/pressed/loading/disabled | everywhere |
| `FixedCTA({label,onClick})` | fixed bottom bar with one wide primary button, above SubNav | visible/hidden | KP result (every tab), horary result |
| `Field({label,value,type,suffix,hint,error})` | floating mini-label in the box, bold value | focus, error, disabled (e.g. TZ) | all forms |
| `NumberStepper({value,step,min,max,suffix})` | editable field with small − / + buttons ("N 16.8409", "E 96.1735") | — | KP entry, Vargas |
| `DateTriple({day,month,year})` | three boxes ရက်/လ/နှစ် | invalid | all birth forms |
| `TimeInput({h,m,s})` | HH:MM:SS prefilled with now | — | entry, muhurat |
| `Select({options,value})` | native `<select>` styled | — | ayanamsa, chart style, theme… |
| `LocationButton({city,onPick})` | button showing "Yangon, Myanmar" ▾ opening LocationPicker | — | entry, vargas, trisakka, muhurat |
| `LocationPicker()` | §11.3 | empty, results, no-result | above |
| `Segmented({items,active})` | 2–3 option control (မူလဇာတာ / ဟူးရားဇာတာ) | — | entry |
| `Toggle({label,on})` | switch (e.g. "TSP မေးခွန်း") | — | horary |
| `Chip({label,active,color})` | pill chip | active, outline, count | numerology strip, vargas strip, filters |
| `TabStrip({tabs,active,sticky})` | horizontally scrolling underline tabs; auto-scroll active into view | — | KP result (12 tabs), Trisakka, M-Sann, Muhurat |
| `Accordion({items})` | rows with ⌄ chevron | open/closed | dasha, readings analysis |
| `InfoCard({title,rows})` | key/value stacked rows with coloured header | purple/brown/blue header | Muhurat summary, ဇာတာ ၂ |
| `DataTable({cols,rows,sticky})` | §5 table with sticky first column, retro-red cells | empty, loading | planets, cusps, significators, vargas |
| `ChartCard({model,style,theme,title})` | SVG chart (§27) + legend | style/theme variants | KP, Trisakka, Vargas |
| `Spinner({caption,sub})` | 44px indigo ring, bold caption, dim sub-line | reduced-motion = dots | all slow loads |
| `EmptyState({icon,text})` | centred message | — | lists |
| `Toast()` | bottom pill 3s | — | errors/success |
| `PremiumLine({module})` | green "✓ … Premium အသုံးပြုနေပါသည် (အကန့်အသတ်မရှိ)" strip | shown if entitled | module screens |
| `Paywall({module,priceMmk})` | "✦ ၁ ကြိမ်တွက်လျှင် {n} ကျပ် (သို့) {Module} Premium Plan" + "Plans ›" | — | numerology, others |
| `PlanCard({plan,features})` | tick/cross list + "ဝယ်ယူမည်" / current-plan badge | free/current/paid | Plans |
| `BookCard({book})` | cover (lazy), title, description, meta line, price, "ဖတ်မည်" + "Download" | free/paid/owned | Books |
| `PdfReader({url,title})` | §21 | loading, ready, error | Books |
| `CourseCard({n,title,level,group})` | numbered "01 …" card with coloured outline + › | group colour | Courses |
| `NotificationCard({title,body,time,unread})` | title, body, timestamp | unread dot | Notifications |
| `ColorSwatchRow({colors,value})` | "🎨 စာအုပ်အဖုံးအရောင်" cover-colour picker | — | Ebook |
| `AvatarPicker()` | photo chooser "📷 ပုံရွေးမည် / ပြောင်းမည်" | — | Profile |
| `PromoModal()` | the welcome/promo modal (§10.2); config `features.promo {enabled,intervalDays,channelUrl}`; blocks clicks until dismissed | shown/dismissed | Home |
| `QuestionPicker({onPick,selectedId})` | full page "ဟူးရားမေးခွန်းများ": count line "မေးခွန်း 260 ခု", search "မေးခွန်းကို ရိုက်ရှာပါ", category accordion/chips, question rows with house badges (§11.6) | loading, empty-search, selected | Horary form |
| `HouseBadges({support,obstruct})` | green chips for supporting houses, red chips for obstructing houses | — | QuestionPicker, Horary result |
| `SavedChartsSheet({module,onLoad,onDelete})` | list of saved charts: avatar initial · name · "D/M/YYYY · City" · "×" (§11.5) | empty, loading, offline-cache | KP/horary, Trisakka, M-Sann |
| `AspectLegend()` | "အမြင်အညွှန်းများ (Aspect Legend)" box (§12.10) | — | Western aspects tab |
| `FortunaCard({pof})` | "ကံလဂ် (Fortuna)" 5-cell card (§12.11) | locked reading | ကံလဂ် tab |
| `VerdictCard({verdict})` | "အဟော" verdict paragraph + status chip (ဖြစ်နိုင်/ရောနှော/မဖြစ်နိုင်) | yes/mixed/no | Horary readings |
| `RationaleSteps({steps})` | collapsible "ဇာတာသုံးသပ်ချက်" with numbered steps ၁။ ၂။ ၃။ … | collapsed/open | Natal + horary readings |
| `EbookBlock({kind})` | the Ebook card: title, `ColorSwatchRow`, export button (§13.4) | locked, exporting | Readings |
| `TarotSlotGrid({n,cards})` | 4-column grid of face-up picked cards with a blank slot for the next pick | — | 12-card spread |
| `TarotMonthReading({items})` | "လ N · {card} ({meaning})" + paragraph list | AI/static source chip | 12-card spread |
| `KeyRedeemCard()` | the `#key` card (§24.6) | idle, loading, success, error | Key screen |


## §7 Shells, router, state

### §7.1 Two shells [OBSERVED]
1. **Home shell** — fixed photo background + veil, top bar, scrolling content, floating `HomeNav`. The language pills exist **only here**; the language choice persists to all other screens.
2. **Inner shell** — `#f5f9ff` page, sticky white `AppHeader`, content in `.col`, optional `SubNav` pill at the bottom (every tool has its own small sub-nav), optional `FixedCTA` above it.

`AppHeader`: round white back button (left; browser Back also works), centred bold indigo **app name** with the **screen name** under it (e.g. "ဇာတာရလဒ်", "ပရိုဖိုင်", "M-Sann (မြန်မာ့ရိုးရာ)"), right pill **"ဝင်ရန်"** (aria-label "အကောင့်") when signed out, or the account initial chip when signed in; tapping either goes to `#profile`.

### §7.2 Router [OBSERVED hashes + designed additions]
Implement a real `hashchange` router (the reference only navigated by clicks and ignored typed hashes — do **not** copy that quirk). `navigate(hash,{replace})`, `back()`, guards, scroll restore, focus the screen `<h1>`, lazy `import()` per screen, 150ms spinner delay.

| Hash | Screen | Tag |
|---|---|---|
| `#home` (default, empty hash) | Home | OBSERVED |
| `#entry` | KP form (natal/horary tabs) | OBSERVED |
| `#calculating` | spinner while the worker runs (always `replace`) | OBSERVED |
| `#result/:id` | KP result (12 tabs; `?tab=chart1…`) | OBSERVED content, DESIGNED hash |
| `#readings/:id` | "KP မူလဇာတာအဟောများ" / "ဟူးရားဇာတာအဟောများ" | OBSERVED content, DESIGNED hash |
| `#numerology` `#trisakka` `#msann` `#muhurat` `#tarot` `#sarodaya` `#vargas` `#books` `#courses` `#plans` `#profile` `#notifications` | modules | OBSERVED |
| `#key` | optional redeem-code screen (feature flag `features.redeemKeys`) | **OBSERVED** (§24.6) |
| `#book/:id`, `#course/:id` | extras | DESIGNED |
| other | 404 card + "Go home" | DESIGNED |

### §7.3 Store keys
`lang('my'|'en')`, `session`, `profile`, `wallet{balanceMmk}`, `entitlements{[module]:{plan,expiresAt|null,source}}`, `unreadCount`, `lastCharts[]`, `settings{chartStyle,chartTheme,ayanamsa,node,yearLen,chartLabels,city}`.

## §8 i18n dictionary (labels are **[OBSERVED]** unless tagged)

Two flat JSON files `my.json`/`en.json`, keys dotted, `t(key,params)`, fall-back en → my → key. A unit test fails if key sets differ. English strings marked "—" were not captured: write natural English. Numerals: Burmese digits (၀–၉) appear in a few places (trial notification, calendar, "၁ / ၂၁" counters); keep a `formatNumber(n,{my:true})` helper.

### §8.1 Chrome and Home
| key | Burmese | English |
|---|---|---|
| lang.my / lang.en | 🇲🇲 မြန်မာ / 🇬🇧 English | same |
| home.balance | 💵 {n} ကျပ် | MMK {n} |
| home.bell | အသိပေးချက်များ | Notifications |
| home.tagline | KP နက္ခတ်ဗေဒင် | KP Astrology |
| home.version | Version {v} | Version {v} |
| home.section | ဗေဒင်စနစ်များ | Astrology Systems |
| nav.home / nav.topup / nav.profile | မူလ / ငွေဖြည့်ရန် / ပရိုဖိုင် | Home / Top Up / Profile |
| tile.kp … tile.courses | KP စနစ် · ဂဏန်းဗေဒင် · တြိစက္ကဇာတာ · M-Sann · မုဟုတ္တ · တားရော့ · သရောဒယ · ဝဂ္ဂစက်များ · ဗေဒင်စာအုပ်များ · သင်တန်း | KP System · Numerology · Trisakka Chart · M-Sann · Muhurat · Tarot · *(Sarodaya, untranslated)* · Varga Charts · Astrology Books · Courses |
| header.login / header.loginAria | ဝင်ရန် / အကောင့် | Log in / Account |
| subnav.calc / subnav.plans / subnav.key | တွက်ရန် / Plans / Key ထည့်ရန် | Calculate / Plans / Enter key |
| modal.title | KP နက္ခတ်ဗေဒင်ပညာ | KP Astrology |
| modal.cta | Telegram Channel ကို Join မည် ↗ | Join the Telegram channel ↗ |
| modal.later | နောက်မှ ကြည့်မည် | Maybe later |
| modal.eyebrow | ✦ {{APP_NAME}} · KP ASTROLOGY ✦ | same |
| loading.generic | …ဖတ်နေပါသည်… | Loading… |
| loading.calc | Swiss Ephemeris ဖြင့် ဇာတာတွက်နေပါသည်… | Calculating with Swiss Ephemeris… |

### §8.2 KP entry, horary, result
| key | Burmese | English |
|---|---|---|
| entry.tab.natal / entry.tab.horary | မူလဇာတာ / ဟူးရားဇာတာ | Natal / Horary |
| entry.mm | MM | MM |
| entry.name | အမည်ထည့်ပါ | Enter name |
| entry.day / month / year | ရက် / လ / နှစ် | Day / Month / Year |
| entry.time | အချိန် | Time |
| entry.ayanamsa.options | KP New · Lahiri · KP Old · Raman | same |
| entry.lat / lon / tz | N / E / TZ | N / E / TZ |
| entry.submit | ဇာတာတွက်မည် | Calculate chart |
| result.header | ဇာတာရလဒ် | Chart result |
| result.lagna | လဂ် {sign} {deg}° {min}′ | Asc {sign} … |
| result.ayanamsa | အယနံသ {v}° | Ayanamsa {v}° |
| tab.1 … tab.12 | ဇာတာ ၁ · ဇာတာ ၂ · ဂြိုဟ် · ဘာဝ · ဒသာ · စိုးမိုးဂြိုဟ် · ဂြိုဟ်အကျိုးဆောင် · ဘာဝအကျိုးဆောင် · နည်းစနစ်များ · ဂြိုဟ်မြင် (အရှေ့) · ဂြိုဟ်မြင် (အနောက်) · ကံလဂ် | Chart 1 · Chart 2 · Planets · Houses · Dasha · Ruling planets · Planet significators · House significators · Methods · Aspects (Eastern) · Aspects (Western) · Part of Fortune |
| cta.natalReadings | မူလဇာတာအဟောများကြည့်ရန် | View natal readings |
| cta.horaryReadings | ဟူးရားဇာတာအဟောများကြည့်ရန် | View horary readings |
| chart.radix / chart.transit / chart.horary | မူလဇာတာ / ကောဇာဇာတာ / ဟူးရားဇာတာ | Natal / Transit / Horary chart |
| chart.view | ပုံမှန်အနေအထား / မူလ + ကောဇာ | Normal / Natal + Transit |
| chart.rotation | {n} တန့်ဘာဝ (n=၁…၁၂) | House {n} as first |
| chart.legend.moon | ● လ · လဂ် | ● Moon · Lagna |
| chart.legend.retro | ↶ R · နောက်ပြန် | ↶ R · Retrograde |
| finder.title / finder.go | ◷ ကောဇာ ရာသီ/နက္ခတ်/ဘုတ္တိ အချိန်ရှာရန် / ◷ အချိန်ရှာမည် | ◷ Transit sign/star/sub time finder / ◷ Find times |
| finder.cols | စတင်သည့် ရက်/အချိန် · ရာသီသခင် · နက္ခတ်သခင် · ဘုတ္တိသခင် | Start · Sign lord · Star lord · Sub lord |
| info.panel | ဇာတာအချက်အလက်များ | Chart details |
| ruling.block | စိုးမိုးဂြိုဟ်များ | Ruling planets |
| planets.cols | ဂြိုဟ် · အံသာ/မိနစ် · ရာသီ · နက္ခတ် · ဘုတ္တိ · ဝိဘုတ္တိ | Planet · Deg/Min · Sign lord · Star lord · Sub lord · Sub-sub lord |
| houses.cols | ဘာဝ(တန့်) · အံသာ/မိနစ် · ရာသီ · နက္ခတ် · ဘုတ္တိ · ဝိဘုတ္တိ | House · Deg/Min · … |
| dasha.birth | ⌛ မွေးစဉ် ဒသာအခြေခံ | Birth dasha base |
| dasha.current | လက်ရှိ အသက်ဝင်နေသော ဒသာ | Currently running dasha |
| dasha.levels | မဟာဒသာ · ဘုတ္တိ · အန္တရ · သုခုမ | Maha · Bhukti · Antara · Sookshma |
| ruling.rows | နေ့သခင် · စန်းသခင် · စန်းစီးနက္ခတ်သခင် · စန်းစီးဘုတ္တိနက္ခတ်သခင် · လဂ်သခင် · လဂ်စီးနက္ခတ်သခင် · လဂ်စီးဘုတ္တိနက္ခတ်သခင် | Day lord · Moon sign lord · Moon star lord · Moon star's sub lord · Lagna lord · Lagna star lord · Lagna star's sub lord |
| sig.planet.cols | L1 (အကြီးဆုံး) · L2 (ဒုတိယ) · L3 (တတိယ) · L4 (စတုတ္ထ) · ကိုယ်စားလှယ်ဂြိုဟ် | L1 (strongest) · L2 · L3 · L4 · Agent planet |
| sig.method.label | နည်းစနစ် ရွေးရန် | Method |
| sig.methods | လေးဆင့်အကျိုးဆောင် · နဒီ · S. P. Khullar · K. Baskaran · A. Devaraj · Multi Stellar · အဆင့်ငါးဆင့် | 4-step · Nadi · S. P. Khullar · K. Baskaran · A. Devaraj · Multi Stellar · 5-step |
| fortune.title | ကံလဂ် | Part of Fortune |

Planet short names in tables (transcribed from the reference; verify with Kxant — **[PENDING OBSERVATION]** for exact spelling): order Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu = `နေ, လ, ဂါ, ဟူး, ပူး, ကြာ, စနေ, ရာဟု, ကိတ်`, with **"(ဝ)"** appended to retrograde planets (ဝက်ကြ). Sign names (Burmese): မိဿ ပြိဿ မေထုန် ကရကဋ် သိဟ် ကန် တူ ဗြိစ္ဆာ ဓနု မကာရ ကုမ် မိန် (Aquarius = **ကုမ်** as on the reference). Weekdays: တနင်္ဂနွေ တနင်္လာ အင်္ဂါ ဗုဒ္ဓဟူး ကြာသပတေး သောကြာ စနေ.

### §8.2b Labels added by Run 5 [OBSERVED] and the full EN/MM map rule
**Language toggle** [OBSERVED]: switching to English changes the whole Home: wallet **"💵 MMK 0"**, section title **"Astrology Systems"**, tiles **KP System · Numerology · Trisakka Chart · M-Sann · Muhurat · Tarot · Sarodaya · Varga Charts · Astrology Books · Courses**, nav **Home · Top Up · Profile**, subtitle **"KP Astrology"**. On the reference the Sarodaya tile stayed Burmese — **ours must translate it** (`home.tile.sarodaya` en = "Sarodaya"). The choice is **persisted** (`kpc:lang`, and `profiles.lang` when signed in). **Rule: every key in `my.json` has an English value; the test fails on any missing or identical-by-accident value except proper nouns.**
| key | Burmese | English |
|---|---|---|
| horary.q.title / horary.q.count / horary.q.search | ဟူးရားမေးခွန်းများ / မေးခွန်း {n} ခု / မေးခွန်းကို ရိုက်ရှာပါ | Horary questions / {n} questions / Search a question |
| horary.q.default | အလုပ်ရမလား၊ ဘယ်တော့လဲ? | Will I get the job, and when? |
| horary.tsp / horary.range.249 / horary.range.2193 | TSP မေးခွန်း / KP ၁–၂၄၉ / KP ၁–၂၁၉၃ | TSP question (number horary) / KP 1–249 / KP 1–2193 |
| horary.number / horary.submit | ဆန္ဒနက္ခတ် / ဟူးရားဇာတာတွက်မည် | Horary number / Cast horary chart |
| horary.result.no-transit | ဟူးရားဇာတာတွင် သီးခြားကောဇာဇာတာ မပြပါ။ | No separate transit chart for a horary chart. |
| horary.readings.title / horary.verdict / horary.rationale | ဟူးရားဇာတာအဟောများ / အဟော / ဇာတာသုံးသပ်ချက် | Horary readings / Verdict / Chart analysis |
| horary.step.1 | ၁။ မေးခွန်းဟာ တကယ်စိတ်ထဲက မေးတာလား။ | 1. Is the question sincere (radical)? |
| aspects.east.s1 / aspects.east.s2 | ဂြိုဟ် အချင်းချင်း အမြင်များ / ဂြိုဟ်မှ အိမ်များသို့ အမြင်များ | Planet-to-planet aspects / Planet-to-house aspects |
| aspects.west.legend | အမြင်အညွှန်းများ (Aspect Legend) | Aspect legend |
| aspects.conj / trine / sextile / square / opp | ပူးယှဉ် / Trine / Sextile / Square / Opposition | Conjunction / Trine / Sextile / Square / Opposition |
| aspects.legend.trine / sextile / square / opp | Trine (120°) အလွန်ကောင်း / Sextile (60°) အဆင်ပြေ / Square (90°) အတိုက်အခံ / Opposition (180°) အားပြိုင် | Trine (120°) very favourable / Sextile (60°) helpful / Square (90°) friction / Opposition (180°) rivalry |
| fortuna.title / fortuna.cells | ကံလဂ် (Fortuna) / တည်နေရာ · ရာသီသခင် · နက္ခတ်သခင် · ဘုတ္တိသခင် · ဝိဘုတ္တိသခင် | Fortuna / Position · Sign lord · Star lord · Sub lord · Sub-sub lord |
| readings.natal.intro | {name} · အဟောခေါင်းစဉ်ကိုရွေး၍ အဟောနှင့် ဇာတာသုံးသပ်ချက်ကို ဖတ်ပါ။ | {name} · Pick a topic to read the verdict and the chart analysis. |
| ebook.horary.title / ebook.horary.btn | KP ဟူးရားဇာတာ ဟောစာတမ်း Ebook / ▣ ဟူးရားဇာတာ ဟောစာတမ်းထုတ်ရန် | KP horary reading e-book / ▣ Export horary e-book |
| tarot.q.prompt / tarot.q.pick | သိချင်တဲ့အကြောင်း / နောက်ထပ် 1 ကတ် ရွေးပါ။ | What do you want to know? / Pick 1 more card. |
| tarot.card.aria | ကတ် {n} ရွေးရန် | Pick card {n} |
| tarot.q.result / tarot.again / tarot.howto | တားရော့အဟော / ကတ်အသစ်ရွေးရန် / ဖတ်နည်းများ | Tarot reading / Pick a new card / How to read |
| tarot.month | လ {n} | Month {n} |
| saved.kp / saved.tri / saved.msann | သိမ်းထားသောမူလဇာတာများ / 📂 သိမ်းထားသော တြိစက္ကဇာတာများ ({n}) / သိမ်းထားသောဇာတာ ({n}) | Saved natal charts / 📂 Saved Trisakka charts ({n}) / Saved charts ({n}) |
| key.title / key.btn / key.ok / key.plans | 🔑 KP Standard / Premium Key / ✓ Key ဖြည့်မည် / ✓ KP Plan ကို ဤအကောင့်တွင် အသုံးပြုနိုင်ပါပြီ။ · 💎 Plans များကြည့်ရန် | 🔑 KP Standard / Premium key / ✓ Redeem key / ✓ The KP plan is active on this account. · 💎 View plans |
| promo.title / promo.join / promo.later | KP နက္ခတ်ဗေဒင်ပညာ / Telegram Channel ကို Join မည် ↗ / နောက်မှ ကြည့်မည် | KP Astrology / Join our Telegram channel ↗ / Maybe later |
| settings.chartLabels | MM | MM (Myanmar chart labels) |

### §8.3 Other modules
| key | Burmese |
|---|---|
| num.headline / num.desc | ဂဏန်းများထဲက သင့်ဇာတာ / မွေးသက္ကရာဇ်၊ အမည်နဲ့ နှစ်အလိုက် သင့်အတွက် အဟောများ |
| num.card | ▦ တွက်ချက်ရန် အချက်အလက် |
| num.name / num.year | အမည် (English) / ဟောမည့်နှစ် |
| num.paywall | ✦ ၁ ကြိမ်တွက်လျှင် {n} ကျပ် (သို့) Numerology Premium Plan |
| num.submit / num.loading | ✦ ဂဏန်းဇာတာတွက်မည် / ✦ တွက်ချက်နေပါသည်… |
| num.redo / num.counter / num.nav | ← အသစ်ပြန်တွက်ရန် / {i} / {n} (Burmese digits) / ဟောစာတမ်းများ |
| num.premium | ✓ Numerology Premium အသုံးပြုနေပါသည် (အကန့်အသတ်မရှိ) |
| num.name.badges | စိတ်ဝိညာဉ် · ပြင်ပ · အမည်ကိန်း |
| num.planes | စိတ်ပိုင်း · စိတ်ခံစားမှု · ရုပ်ပိုင်း (• {n} လုံး) |
| num.arrow.159 / num.arrow.357 | ပြတ်သားမှုမြှား (၁၅၉) / သံသယမြှား (၃၅၇) |
| tri.name / tri.sex / tri.time / tri.place | ဇာတာရှင်အမည် / ကျား · မ / မွေးချိန် / မွေးဖွားရာမြို့ |
| tri.submit / tri.saved | တြိစက္ကဇာတာတွက်မည် / 📂 သိမ်းထားသော တြိစက္ကဇာတာများ ({n}) |
| tri.tabs | ရာသီ · ဘာဝ · နဝင်း / ဝဂ္ဂစက်များ / ဂုဏ်အဆင့် & ဗလ / ဝိံသောတ္တရီဒသာ / ယုဂ် & အဟောအပြည့်အစုံ |
| tri.ebook | 📘 တြိစက္က Ebook ထုတ်မည် |
| msann.title | M-Sann (မြန်မာ့ရိုးရာ) |
| msann.tabs | ဆန်းတွက်ရိုး · အင်္ဂဝိဇ္ဇာ · ပြက္ခဒိန် · မဟာကာလကြီး · သိမ်းထားသောဇာတာ ({n}) · Plans |
| msann.name / birth / weekday / targetYear | ဇာတာရှင်အမည် (သိမ်းဆည်းရန်) / မွေးရက် · မွေးလ · မွေးနှစ် / မွေးနေ့ (နေ့နံ) / တွက်မည့်နှစ် |
| msann.submit | တွက်ချက်မည် |
| msann.calendar.era | မြန်မာသက္ကရာဇ်: {year} ခုနှစ် · {month}လပိုင်း |
| msann.thingyan | အကြိုနေ့ · အကျနေ့ · အကြတ်နေ့ · အတက်နေ့ · New Year |
| msann.qtypes | လာဘ်လာဘ / ငွေကြေး · အလုပ်အကိုင် / ရာထူး · အိမ်ထောင်ရေး / မေတ္တာရေး · ကျန်းမာရေး · ခရီးသွားလာရေး · ပညာရေး / စာမေးပွဲ · အမှုအခင်း / ပြိုင်ဆိုင်မှု |
| varga.title / varga.banner / varga.headline | ဝဂ္ဂစက်များ (၂၀ မျိုး) / {{APP_NAME}} ဝဂ္ဂစနစ် · ဝဂ္ဂစက် ၂၀ မျိုး (reference showed a teacher's name here — **use the placeholder**) / ဝဂ္ဂစက်များနှင့် ကံဇာတာဟောပြောနည်း |
| varga.ayanamsa / varga.place / varga.submit / varga.redo | အယနံသ / မြို့ / တည်နေရာ / ဝဂ္ဂစက် ၂၀ မျိုး တွက်မည် / ပြင်တွက်မည် |
| varga.subtabs | ဇာတာခွင် · ဝဂ္ဂအဟော · ဝဂ္ဂအင်အား · တွက်နည်း |
| varga.chips | D1 ရာသီ · D2 ဟောရတ် · D3 တြင်း · D4 စတုသင်း · D5 ပဉ္စသင်း · D6 ဆဋ္ဌသင်း · D7 သတ္တသင်း · D8 အဋ္ဌသင်း · D9 နဝင်း · D10 ဒသသင်း · D11 ဧကာဒသသင်း · D12 ဒွါဒသင်း · D16 သောဠသင်း · D20 သုံဗိသသင်း · D24 စောဗိသသင်း · D27 သတ္တဗိသသင်း · D30 တိံသင်း · D40 သုန်စလီသသင်း · D45 ဗျည်းစာလီသသင်း · D60 ဆဋ္ဌိသင်း |
| varga.cols | ဂြိုဟ် · ရာသီ · ဘာဝ · အံသာ · အိမ်အနေအထား |
| muh.title / muh.use | မုဟုတ္တ Premium / 📅 မုဟုတ္တ အသုံးပြုရန် |
| muh.buttons | 📅 တွက်ချက်မည် · ယနေ့ · အသုံးပြုနည်း · Plans |
| muh.chips | အနှစ်ချုပ် · နေ့စဉ် ပဉ္စင်္ဂ · ဟိုရာ · ချိုဃဒိယာ · ဒိုဃဋီ · ရာဟုကာလ · ပဉ္စက · ဘဒြာ · လဂ်ဇယား |
| muh.ceremonies (10) + muh.specials (3) | အိမ်ထောင်မင်္ဂလာ · အိမ်သစ်တက်မင်္ဂလာ · အမည်ပေးမင်္ဂလာ · ပညာစသင်မင်္ဂလာ · ကလေး အစာစကျွေးမင်္ဂလာ · နားထွင်းမင်္ဂလာ · ကလေး ပထမဆုံး ဆံပင်ရိတ်မင်္ဂလာ · ဥပနယနမင်္ဂလာ · ယာဉ်ဝယ်ယူမုဟုတ္တ · အိမ်ခြံမြေ ဝယ်ယူမုဟုတ္တ ‖ သဗ္ဗတ္ထသိဒ္ဓိယောဂ · အမရိတသိဒ္ဓိယောဂ · ခွဲမွေးချိန်း |
| loc.title / loc.search / loc.search.muhurat | မြို့ရွေးချယ်ရန် / မြို့အမည် ရိုက်ရှာပါ… / မြို့အမည် ရိုက်ထည့်ပါ… |
| tarot.header | တားရော့ · Rider–Waite–Smith · ကတ် ၇၈ ချပ် |
| tarot.spreads | တစ်ကတ်ဟောစနစ် · ၃ ကတ်ဟောစနစ် · ၁၂ ကတ်ဟောစနစ် · သိလိုရာမေးစနစ် · တားရော့ယတြာ |
| tarot.ph.q / tarot.ph.problem | သိချင်တဲ့အကြောင်း / ဇာတာရှင်၏ ပြဿနာ / အခက်အခဲကို ရေးပါ |
| tarot.picked / tarot.reading / tarot.loading | ကတ်ရွေးပြီးပါပြီ။ / တားရော့အဟော / အဟော ရေးနေပါသည်… |
| tarot.past/present/future | ၁။ အတိတ်ကာလ / ၂။ ပစ္စုပ္ပန်ကာလ / ၃။ အနာဂတ်ကာလ |
| tarot.summary / tarot.charm / tarot.remedy / tarot.newq | ဇာတာတစ်ခုလုံး၏ အနှစ်ချုပ်နှင့် အကြံပြုချက် / အဆောင်တားရော့ကတ် / ဆောင်ရွက်ရမည့် ယတြာ / ပြဿနာအသစ်မေးရန် |
| tarot.actions | ဖတ်နည်းများ · ပြန်မွှေမည် · ယတြာနှင့် အဆောင်ကတ် ကြည့်မည် · အဟောဖတ်ရန် · ကတ်အသစ်ရွေးရန် · ပြန်စမ်းရန် |
| tarot.shuffle / tarot.pick | ကတ်များ မွှေနေပါသည်… / နောက်ထပ် {n} ကတ် ရွေးပါ။ |
| saro.title | နာမသရ ၈ ပါး တွက်ချက်ရန် |
| saro.sections | နာမည်အသံနှင့် အက္ခရာ · မွေးဇာတာမှ လတည်နေရာ |
| saro.fields | အစဝဏ္ဏ၏ သရအသံ · နာမည်၏ အစအက္ခရာ · (ph) ၂ ၂ ၃ ၃ · ဇီဝသရ အက္ခရာတန်ဖိုးများ · ဇီဝသရ အက္ခရာဇယား · ရာသီ · အင်္သာ (°) · လိတ္တာ (′) |
| saro.buttons | နာမသရ တွက်မည် · စာအုပ်နမူနာ |
| saro.result | နာမသရ ရလဒ် / အချက်အလက်ထည့်ပြီး တွက်ချက်ပါ။ |
| books.title / books.search | {{APP_NAME}} ဗေဒင်စာအုပ်များ / စာအုပ်အမည်ရှာရန် |
| books.chips | အားလုံး · KP · သင်တန်းမူ · အခြားကျမ်းများ |
| books.meta | PDF • {n} pages • {mb} MB • မြန်မာ |
| books.free | အခမဲ့ |
| books.read / books.download / books.close | ဖတ်မည် / Download / ပိတ်ရန် |
| books.prev / books.next / books.page | ရှေ့စာမျက်နှာ / နောက်စာမျက်နှာ / {i} / {n} |
| courses.tabs | မြန်မာ့ရိုးရာ · KP နက္ခတ် |
| courses.headline | မြန်မာ့ရိုးရာဗေဒင်ပညာသင်တန်းများ |
| notif.title / notif.refresh / notif.needLogin | အသိပေးချက်များ / ↻ ပြန်ဖတ်ရန် / အသိပေးချက်များ ကြည့်ရန် Account ဝင်ပါ။ |
| plans.title | အစီအစဉ်များနှင့် ငွေဖြည့်ရန် |
| plans.topup / plans.trial | 💳 ငွေဖြည့်ရန် › / 🎁 {n} နာရီအစမ်းသုံးရယူရန် › |
| plans.tabs | KP နက္ခတ် · တြိစက္က · မြန်မာ့ရိုးရာ · ဂဏန်းဗေဒင် · မုဟုတ္တ · တားရော့ |
| plans.buy / plans.current | ဝယ်ယူမည် / ✓ လက်ရှိအသုံးပြုနေသော Plan |
| plans.premiumLine | ✓ {module} Premium အသုံးပြုနေပါသည် (အကန့်အသတ်မရှိ) |
| trial.dialog | Telegram Bot တွင် Start နှိပ်၍ {n} နာရီအစမ်းသုံးခွင့်ကို အတည်ပြုပါ။ ဖုန်းတစ်လုံးလျှင် တစ်ကြိမ်သာ ရယူနိုင်ပါသည်။ (**{n} = TRIAL_HOURS**, written in Burmese numerals/days when ≥ 24: "၃ ရက်") |
| topup.title / topup.amount / topup.ph / topup.buy | ငွေပမာဏရိုက်ထည့်ရန် / ငွေပမာဏ (ကျပ်) / 10000 / ဝယ်ယူမည် |
| profile.* | သင့်ရဲ့ ဗေဒင်အဖော် · ဗားရှင်း {v} · Account ဝင်ရန် · {{APP_NAME}} Account သို့ ဝင်ရောက်ပါ · အီးမေးလ် · စကားဝှက် · Password မေ့နေပါသလား? · ဝင်မည် · သို့မဟုတ် · Apple · Google · Account အသစ်ဖန်တီးမည် · Account ဖန်တီးမည် · ခဏစောင့်ပါ… · ပရိုဖိုင် · 📷 ပုံရွေးမည် / ပြောင်းမည် · အမည် · ✓ Profile သိမ်းမည် · 🔒 Password လုံခြုံရေး · Password အသစ် · Password အသစ် ထပ်မံထည့်ရန် · 🔑 Password ပြောင်းမည် · Account မှထွက်မည် · Account ကို အပြီးဖျက်မည် |
| readings.* | KP မူလဇာတာအဟောများ · အဟောအမျိုးအစားရွေးရန် · အဟော · ဇာတာသုံးသပ်ချက် › · ▣ ဤအဟောကို Ebook ထုတ်ရန် · KP မူလဇာတာ ဟောစာတမ်း Ebook · 🎨 စာအုပ်အဖုံးအရောင် · ▣ မူလဇာတာ ဟောစာတမ်းထုတ်ရန် |

Thirteen reading topics (Burmese, exact order) — see §13.2.

## §9 Data shapes (JSON contracts shared by engine, UI and tests)

All engine outputs are plain JSON (no classes) so they can cross the Web Worker boundary and be stored in Supabase `jsonb`. Lord ids: `Su Mo Ma Me Ju Ve Sa Ra Ke`. `signIdx` 0=Aries … 11=Pisces. Longitudes are sidereal degrees `0 ≤ lon < 360`. House numbers are KP/Placidus houses 1–12.

### §9.1 `ChartInput`
```json
{ "mode":"natal", "name":"Test", "y":2000,"m":1,"d":1,"hh":10,"mm":0,"ss":0,
  "lat":16.8409,"lon":96.1735,"tz":6.5, "ayanamsa":"kp-new",
  "node":"mean","yearLen":365.25,
  "horary":null }
```
Horary: `"mode":"horary","horary":{"number":1,"extended":false,"tsp":false,"questionId":"job-when"}`.

### §9.2 `ChartResult` — **real values** for the golden test chart (see §26.12; these were computed with the same library the app uses and match the numbers visible on the reference: header "လဂ် ကုမ် 10° 01′", "အယနံသ 23.7602°", Moon star 15 Rahu, balance 6y 4m, Part of Fortune "ဓနု 09°04′", Jupiter→Sun "9 တန့်")
```json
{
 "meta": {
  "engineVersion": "1.0.0",
  "ephemeris": "moshier",
  "jdUT": 2451544.6458333,
  "ayanamsa": "kp-new",
  "ayanamsaDeg": 23.7602,
  "nodeType": "mean",
  "houseSystem": "placidus"
 },
 "input": {
  "name": "Test",
  "y": 2000,
  "m": 1,
  "d": 1,
  "hh": 10,
  "mm": 0,
  "ss": 0,
  "lat": 16.8409,
  "lon": 96.1735,
  "tz": 6.5,
  "ayanamsa": "kp-new",
  "mode": "natal"
 },
 "header": {
  "dateText": "01/01/2000 10:00:00",
  "placeText": "Yangon, Myanmar · UTC+6.5",
  "lagnaText": "လဂ် ကုမ် 10° 01′",
  "ayanamsaText": "အယနံသ 23.7602°"
 },
 "asc": {
  "lon": 310.0202,
  "signIdx": 10,
  "degInSign": 10.0202
 },
 "mc": 226.6332,
 "planets": [
  {
   "id": "Su",
   "lon": 256.2477,
   "signIdx": 8,
   "degInSign": 16.2477,
   "retro": false,
   "house": 11,
   "owns": [
    7
   ],
   "lords": {
    "sign": "Ju",
    "star": "Ve",
    "sub": "Mo",
    "subSub": "Mo",
    "nakshatra": 20,
    "subNo": 178
   }
  },
  {
   "id": "Mo",
   "lon": 195.2963,
   "signIdx": 6,
   "degInSign": 15.2963,
   "retro": false,
   "house": 8,
   "owns": [
    6
   ],
   "lords": {
    "sign": "Ve",
    "star": "Ra",
    "sub": "Ve",
    "subSub": "Ve",
    "nakshatra": 15,
    "subNo": 135
   }
  },
  {
   "id": "Ma",
   "lon": 303.9284,
   "signIdx": 10,
   "degInSign": 3.9284,
   "retro": false,
   "house": 12,
   "owns": [
    3,
    10
   ],
   "lords": {
    "sign": "Sa",
    "star": "Ma",
    "sub": "Ve",
    "subSub": "Ju",
    "nakshatra": 23,
    "subNo": 210
   }
  },
  {
   "id": "Me",
   "lon": 247.5782,
   "signIdx": 8,
   "degInSign": 7.5782,
   "retro": false,
   "house": 10,
   "owns": [
    5,
    8
   ],
   "lords": {
    "sign": "Ju",
    "star": "Ke",
    "sub": "Ju",
    "subSub": "Ju",
    "nakshatra": 19,
    "subNo": 173
   }
  },
  {
   "id": "Ju",
   "lon": 1.4786,
   "signIdx": 0,
   "degInSign": 1.4786,
   "retro": false,
   "house": 2,
   "owns": [
    2,
    11
   ],
   "lords": {
    "sign": "Ma",
    "star": "Ke",
    "sub": "Ve",
    "subSub": "Ma",
    "nakshatra": 1,
    "subNo": 2
   }
  },
  {
   "id": "Ve",
   "lon": 217.3774,
   "signIdx": 7,
   "degInSign": 7.3774,
   "retro": false,
   "house": 9,
   "owns": [
    4,
    9
   ],
   "lords": {
    "sign": "Ma",
    "star": "Sa",
    "sub": "Ke",
    "subSub": "Ke",
    "nakshatra": 17,
    "subNo": 151
   }
  },
  {
   "id": "Sa",
   "lon": 16.6426,
   "signIdx": 0,
   "degInSign": 16.6426,
   "retro": true,
   "house": 2,
   "owns": [
    1,
    12
   ],
   "lords": {
    "sign": "Ma",
    "star": "Ve",
    "sub": "Mo",
    "subSub": "Ju",
    "nakshatra": 2,
    "subNo": 12
   }
  },
  {
   "id": "Ra",
   "lon": 101.2992,
   "signIdx": 3,
   "degInSign": 11.2992,
   "retro": true,
   "house": 6,
   "owns": [],
   "lords": {
    "sign": "Mo",
    "star": "Sa",
    "sub": "Mo",
    "subSub": "Ra",
    "nakshatra": 8,
    "subNo": 71
   }
  },
  {
   "id": "Ke",
   "lon": 281.2992,
   "signIdx": 9,
   "degInSign": 11.2992,
   "retro": true,
   "house": 12,
   "owns": [],
   "lords": {
    "sign": "Sa",
    "star": "Mo",
    "sub": "Ma",
    "subSub": "Ju",
    "nakshatra": 22,
    "subNo": 196
   }
  }
 ],
 "cusps": [
  {
   "n": 1,
   "lon": 310.0202,
   "signIdx": 10,
   "lords": {
    "sign": "Sa",
    "star": "Ra",
    "sub": "Ju",
    "subSub": "Mo",
    "nakshatra": 24,
    "subNo": 214
   },
   "occupants": []
  },
  {
   "n": 2,
   "lon": 346.7056,
   "signIdx": 11,
   "lords": {
    "sign": "Ju",
    "star": "Me",
    "sub": "Me",
    "subSub": "Me",
    "nakshatra": 27,
    "subNo": 241
   },
   "occupants": [
    "Ju",
    "Sa"
   ]
  },
  {
   "n": 3,
   "lon": 19.0969,
   "signIdx": 0,
   "lords": {
    "sign": "Ma",
    "star": "Ve",
    "sub": "Ra",
    "subSub": "Me",
    "nakshatra": 2,
    "subNo": 14
   },
   "occupants": []
  },
  {
   "n": 4,
   "lon": 46.6332,
   "signIdx": 1,
   "lords": {
    "sign": "Ve",
    "star": "Mo",
    "sub": "Sa",
    "subSub": "Ve",
    "nakshatra": 4,
    "subNo": 33
   },
   "occupants": []
  },
  {
   "n": 5,
   "lon": 72.0082,
   "signIdx": 2,
   "lords": {
    "sign": "Me",
    "star": "Ra",
    "sub": "Sa",
    "subSub": "Ra",
    "nakshatra": 6,
    "subNo": 49
   },
   "occupants": []
  },
  {
   "n": 6,
   "lon": 98.6193,
   "signIdx": 3,
   "lords": {
    "sign": "Mo",
    "star": "Sa",
    "sub": "Ve",
    "subSub": "Mo",
    "nakshatra": 8,
    "subNo": 69
   },
   "occupants": [
    "Ra"
   ]
  },
  {
   "n": 7,
   "lon": 130.0202,
   "signIdx": 4,
   "lords": {
    "sign": "Su",
    "star": "Ke",
    "sub": "Sa",
    "subSub": "Ke",
    "nakshatra": 10,
    "subNo": 91
   },
   "occupants": []
  },
  {
   "n": 8,
   "lon": 166.7056,
   "signIdx": 5,
   "lords": {
    "sign": "Me",
    "star": "Mo",
    "sub": "Sa",
    "subSub": "Ve",
    "nakshatra": 13,
    "subNo": 116
   },
   "occupants": [
    "Mo"
   ]
  },
  {
   "n": 9,
   "lon": 199.0969,
   "signIdx": 6,
   "lords": {
    "sign": "Ve",
    "star": "Ra",
    "sub": "Mo",
    "subSub": "Ve",
    "nakshatra": 15,
    "subNo": 137
   },
   "occupants": [
    "Ve"
   ]
  },
  {
   "n": 10,
   "lon": 226.6332,
   "signIdx": 7,
   "lords": {
    "sign": "Ma",
    "star": "Sa",
    "sub": "Ju",
    "subSub": "Ra",
    "nakshatra": 17,
    "subNo": 157
   },
   "occupants": [
    "Me"
   ]
  },
  {
   "n": 11,
   "lon": 252.0082,
   "signIdx": 8,
   "lords": {
    "sign": "Ju",
    "star": "Ke",
    "sub": "Me",
    "subSub": "Ve",
    "nakshatra": 19,
    "subNo": 175
   },
   "occupants": [
    "Su"
   ]
  },
  {
   "n": 12,
   "lon": 278.6193,
   "signIdx": 9,
   "lords": {
    "sign": "Sa",
    "star": "Su",
    "sub": "Ve",
    "subSub": "Ra",
    "nakshatra": 21,
    "subNo": 194
   },
   "occupants": [
    "Ma",
    "Ke"
   ]
  }
 ]
}
```
Notes: `retro` = `longitudeSpeed < 0` (Rahu/Ketu mean node are retrograde by definition). `house` is the Placidus house containing the planet. `owns` lists houses whose **cusp falls in a sign the planet rules** (KP rule); Rahu/Ketu own none. `lords.subNo` is the 1–249 table row.

### §9.3 `DashaResult` (golden chart, UT dates, 365.25-day years)
```json
{
 "balance": {
  "lord": "Ra",
  "years": 6.35,
  "text": "6 နှစ် 4 လ"
 },
 "birthNakshatra": 15,
 "maha": [
  {
   "lord": "Ra",
   "start": "2000-01-01",
   "end": "2006-05-08",
   "years": 6.35
  },
  {
   "lord": "Ju",
   "start": "2006-05-08",
   "end": "2022-05-08",
   "years": 16
  },
  {
   "lord": "Sa",
   "start": "2022-05-08",
   "end": "2041-05-08",
   "years": 19
  },
  {
   "lord": "Me",
   "start": "2041-05-08",
   "end": "2058-05-08",
   "years": 17
  },
  {
   "lord": "Ke",
   "start": "2058-05-08",
   "end": "2065-05-08",
   "years": 7
  },
  {
   "lord": "Ve",
   "start": "2065-05-08",
   "end": "2085-05-08",
   "years": 20
  },
  {
   "lord": "Su",
   "start": "2085-05-08",
   "end": "2091-05-08",
   "years": 6
  },
  {
   "lord": "Mo",
   "start": "2091-05-08",
   "end": "2101-05-09",
   "years": 10
  },
  {
   "lord": "Ma",
   "start": "2101-05-09",
   "end": "2108-05-08",
   "years": 7
  }
 ],
 "current_at_2026_12_02": {
  "maha": "Sa",
  "bhukti": "Me",
  "antara": "Ra",
  "sookshma": "Ra",
  "bhuktiRange": [
   "2025-05-11",
   "2028-01-19"
  ],
  "antaraRange": [
   "2026-11-11",
   "2027-04-07"
  ],
  "sookshmaRange": [
   "2026-11-11",
   "2026-12-03"
  ]
 }
}
```
Deeper levels are produced on demand by `expandDasha(period)`: bhukti length = `parentLen × lordYears / 120`, order starting from the parent lord.

### §9.4 `SignificatorResult` (method `four-step`; golden chart)
`L1` = planets in the star of an occupant of the house (planets: houses occupied by the star lord) … `L4` = the cusp-sign lord (planets: houses owned by itself).
```json
{"method":"four-step","byHouse":{"1":{"L1":[],"L2":[],"L3":["Ve","Ra"],"L4":["Sa"]},"2":{"L1":["Ve","Ra"],"L2":["Ju","Sa"],"L3":[],"L4":["Ju"]},"3":{"L1":[],"L2":[],"L3":["Ma"],"L4":["Ma"]},"4":{"L1":[],"L2":[],"L3":["Su","Sa"],"L4":["Ve"]},"5":{"L1":[],"L2":[],"L3":[],"L4":["Me"]},"6":{"L1":["Mo"],"L2":["Ra"],"L3":["Ke"],"L4":["Mo"]},"7":{"L1":[],"L2":[],"L3":[],"L4":["Su"]},"8":{"L1":["Ke"],"L2":["Mo"],"L3":[],"L4":["Me"]},"9":{"L1":["Su","Sa"],"L2":["Ve"],"L3":["Su","Sa"],"L4":["Ve"]},"10":{"L1":[],"L2":["Me"],"L3":["Ma"],"L4":["Ma"]},"11":{"L1":[],"L2":["Su"],"L3":[],"L4":["Ju"]},"12":{"L1":["Ma","Me","Ju"],"L2":["Ma","Ke"],"L3":["Ve","Ra"],"L4":["Sa"]}},"byPlanet":{"Su":{"L1":[9],"L2":[11],"L3":[4,9],"L4":[7]},"Mo":{"L1":[6],"L2":[8],"L3":[],"L4":[6]},"Ma":{"L1":[12],"L2":[12],"L3":[3,10],"L4":[3,10]},"Me":{"L1":[12],"L2":[10],"L3":[],"L4":[5,8]},"Ju":{"L1":[12],"L2":[2],"L3":[],"L4":[2,11]},"Ve":{"L1":[2],"L2":[9],"L3":[1,12],"L4":[4,9]},"Sa":{"L1":[9],"L2":[2],"L3":[4,9],"L4":[1,12]},"Ra":{"L1":[2],"L2":[6],"L3":[1,12],"L4":[]},"Ke":{"L1":[8],"L2":[12],"L3":[6],"L4":[]}}}
```

### §9.5 `NumerologyResult` (input DOB 15/08/1991, name "JOHN SMITH", forecast year 2027, Pythagorean)
```json
{
 "input": {
  "dob": "1991-08-15",
  "name": "JOHN SMITH",
  "forecastYear": 2027,
  "system": "pythagorean"
 },
 "dobGrid": {
  "rows": [
   [
    "",
    "",
    "99"
   ],
   [
    "",
    "5",
    "8"
   ],
   [
    "111",
    "",
    ""
   ]
  ],
  "counts": {
   "0": 1,
   "1": 3,
   "5": 1,
   "8": 1,
   "9": 2
  }
 },
 "zeros": 1,
 "ruling_dayReduced": 6,
 "conductor_fullDateReduced": 7,
 "lifePath": 7,
 "nameGrid": {
  "counts": {
   "1": 2,
   "2": 1,
   "4": 1,
   "5": 1,
   "6": 1,
   "8": 2,
   "9": 1
  }
 },
 "expression": 8,
 "soulUrge": 6,
 "personality": 11,
 "personalYear_2027": 7,
 "pinnacles": [
  {
   "n": 1,
   "value": 5,
   "untilAge": 29
  },
  {
   "n": 2,
   "value": 8,
   "untilAge": 38
  },
  {
   "n": 3,
   "value": 4,
   "untilAge": 47
  },
  {
   "n": 4,
   "value": 1,
   "untilAge": null
  }
 ],
 "arrowsPresent": [
  "1-5-9"
 ],
 "arrowsMissing": []
}
```
`dobGrid.rows` follows the **observed Lo Shu layout** — rows `[3 6 9] / [2 5 8] / [1 4 7]`; a cell holds the digit repeated by its count (observed: repeats shown like `11`). Rule choices: `ruling_dayReduced` = day of month reduced to 1–9; `conductor_fullDateReduced` = all DOB digits summed and reduced (setting `numerology.rulingMode` swaps which one the UI labels "အုပ်စိုးကိန်း" vs "မွေးရက်ကိန်း" **[PENDING OBSERVATION]**).

### §9.6 `ChartModel` (input of all five SVG generators, §27)
```json
{ "style":"east-indian","theme":"classic","title":"မူလဇာတာ","size":400,
  "ascSignIdx":10,"moonHouse":8,"rotation":1,
  "houses":[ {"n":1,"signIdx":10,"cuspLon":310.0202,"planets":[{"id":"Ma","label":"ဂါ","deg":"3°55′","retro":false}]} ],
  "overlay":null }
```
`overlay` holds the transit planets for the "မူလ + ကောဇာ" view.

### §9.7 `Entitlement`
```json
{ "module":"kp","plan":"premium","source":"purchase|trial|key|admin","startsAt":"2026-12-02T16:40:00Z","expiresAt":"2026-12-05T16:40:00Z" }
```

<!-- END MASTER CONTEXT -->


---

# PART II — SCREEN SPECIFICATIONS

Every screen spec lists: **purpose · layout (top→bottom) · every label · states (empty/loading/error/gated) · interactions · data source · acceptance hooks**. Heights/gaps use tokens from §4. All screens render inside the `.col` phone column.

## §10 Home and global chrome [OBSERVED]

### §10.1 Home layout (top → bottom)
1. **Background**: fixed full-viewport own photo (`public/img/bg-home.webp`, ≤ 180 KB, with `bg-home.jpg` fallback; subject: leaves + pagoda silhouette — **own/royalty-free image**), overlaid by `--veil` white 28%. Never scrolls.
2. **Top bar** (`height:56px`, transparent): left `LangPills` ("🇲🇲 မြန်မာ", "🇬🇧 English" — rounded, translucent `--glass`, active pill brighter with indigo text); right `BalancePill` ("💵 0 ကျပ်" / "MMK 0"; shows `0` when signed out) and `BellButton` (aria "အသိပေးချက်များ", badge).
3. **Profile card** (button → `#profile`): glass card, circular 56px avatar (initial letter, 2px indigo ring, camera badge bottom-right), then, when signed out, "✦ {{APP_NAME}}" (bold navy) — **when signed in the reference shows the username instead** — and subtitle "KP နက္ခတ်ဗေဒင်" (EN "KP Astrology"), and a light-purple pill "Version {{APP_VERSION}}".
4. **Section heading** "ဗေဒင်စနစ်များ" (EN "Astrology Systems"), small caps style, gold underline stub.
5. **Tile grid**: 2 columns × 5 rows, `gap:10px`, tile = glass card `--r-md`, 1px white border, `--sh-1`, subtle blur. Content: illustrated icon (own **gold-framed** 64×64 artwork, `<img loading="lazy" alt="">`) above a one-line label (`--fs-sm`, navy, centred, max 2 lines). Order and hashes: §2 table. Pressed state: `transform:scale(.97)`, shadow reduces.
6. **Floating `HomeNav`** ≈235px pill centred, bottom 12px, glass-strong, `--sh-nav`; 3 items: မူလ (home icon), ငွေဖြည့်ရန် (wallet icon), ပရိုဖိုင် (user icon). Active item = indigo text + 2px underline. "ငွေဖြည့်ရန်" → `#plans?topup=1` (opens the top-up modal), "ပရိုဖိုင်" → `#profile`.

### §10.2 Welcome / promo modal [OBSERVED layout, own text]
- Component `PromoModal`. Shows on Home load **and blocks clicks on the page until dismissed** [OBSERVED]. Config (in `brand.js`/`features.js`): `promo = { enabled:true, intervalDays:7, channelUrl:'{{TELEGRAM_CHANNEL_URL}}' }`. Show again only after `intervalDays` days: dismissing with **"နောက်မှ ကြည့်မည်"** or opening the channel writes `kpc:welcome = now + intervalDays·86400000`.
- Scrim `--scrim`; card ≈220px wide, `--grad-modal`, **1px gold hairline** (`--gold-line`), radius 16px, `--sh-modal`, padding 20/18.
- Content: 56px circle with **gold ring** and a crescent-moon SVG (own); eyebrow "✦ {{APP_NAME}} · KP ASTROLOGY ✦" (gold, letter-spaced 0.22em, 10px); title **"KP နက္ခတ်ဗေဒင်ပညာ"** (white, bold, 17px); one short invitation paragraph (**write your own 2 sentences** inviting people to join `{{TELEGRAM_CHANNEL_URL}}`); full-width **gold pill** `Telegram Channel ကို Join မည် ↗` (opens in a new tab, `rel="noopener"`); text link **"နောက်မှ ကြည့်မည်"** dismisses.
- Esc/outside-click = dismiss. Focus trap. Body scroll lock.

### §10.3 Global behaviours
- **Language**: only the Home pills toggle `lang`; `<html lang>` updates; engine labels re-render without recomputation.
- **Bell count** = unread notifications (needs login; signed out → no badge).
- **Offline**: service worker caches the shell and static data; engine WASM is cached; show a slim "အင်တာနက်မရှိပါ" banner when `navigator.onLine===false`; calculations still work offline, Supabase actions queue-fail with a toast.
- **Install**: a dismissible "Add to Home Screen" prompt in Profile (not on Home).

## §11 KP entry, horary, location picker, calculating

### §11.1 `#entry` — natal form [OBSERVED]
Header: back · "{{APP_NAME}}" / sub "KP စနစ်" · account pill. Content (all in one `.card`):

| # | Control | Details |
|---|---|---|
| 1 | **Mode tabs** | `Segmented`: **မူလဇာတာ** (natal, default) / **ဟူးရားဇာတာ** (horary). A small **"MM" toggle** sits at the corner of the tab group [OBSERVED]: **MM = Myanmar label mode for the chart** — when on, planet names, signs and house labels in the charts and tables are drawn in Burmese short names (နေ လ ဂါ …) and Burmese numerals; when off, Latin abbreviations (Su Mo Ma …) and Latin digits. Persist `settings.chartLabels = 'mm'|'en'` (default `mm`); applies to ChartCard and tables, not to the rest of the UI language. |
| 2 | **Name** | `Field` placeholder **"အမည်ထည့်ပါ"** with a trailing **document (file) icon button** that opens the **"သိမ်းထားသောမူလဇာတာများ"** sheet (§11.5): rows avatar-initial · name · `D/M/YYYY · City` · **×** delete; tapping a row **loads it into the form** (no auto-calculation). Name is optional; blank saves as "ဇာတာ {date}". |
| 3 | **Date** | `DateTriple` labelled ရက်/လ/နှစ် **prefilled with today**. Validation: real calendar date, year 1800–2399 (Swiss Ephemeris Moshier range). Errors inline under the row. |
| 4 | **Time** | `TimeInput` label "အချိန်" `HH:MM:SS`, **prefilled with now** (24h). Seconds editable. |
| 5 | **Ayanamsa** | `Select`: **KP New** (default) · Lahiri · KP Old · Raman. Mapped to ids in §26.1. Persist in `settings.ayanamsa`. |
| 6 | **Location button** | Shows `{city}, {country}` (default **"Yangon, Myanmar"**) with ▾ → `LocationPicker`. |
| 7 | **Lat / Lon** | Two `NumberStepper`s labelled **N** and **E** (default 16.8409 / 96.1735), editable, small − / + buttons (step 0.0001 on tap; hold = ×10). South/West are negative; label stays N/E. |
| 8 | **TZ** | Disabled field **"TZ 6.5"** (updates from the picked city; **disabled** = cannot be typed. DST rule: use the stored UTC offset of the city, never the browser zone). |
| 9 | **Submit** | Gradient primary, full width, **"ဇာတာတွက်မည်"**. |

**Sub-nav** (bottom pill): **တွက်ရန်** (active) · **Plans** (→ `#plans`, tab KP) · **Key ထည့်ရန်** (→ `#key`, §24.6 — shown only when `features.redeemKeys` is on).
**Behaviour**: submit validates → stores `ChartInput` in `store.pending` → `navigate('#calculating',{replace:true})`.

### §11.2 `#entry` — horary tab [OBSERVED]
Same card as natal (name row is replaced by the question row), top → bottom:
1. **Question row** [OBSERVED]: a **question-picker button** whose label is the selected question (default **"အလုပ်ရမလား၊ ဘယ်တော့လဲ?"**) plus a **file icon** (opens "သိမ်းထားသောဟူးရားဇာတာများ", §11.5). Tapping the button opens the **`#horary-questions` picker page** (§11.6) with **260 questions**; picking one returns to the form, shows the question and its **support/obstruct house badges**.
2. **Toggle "TSP မေးခွန်း"** [OBSERVED, resolved]: **TSP switches the form to number-based horary** — on = the **range select** and **ဆန္ဒနက္ခတ်** number are active (the chart's ascendant comes from the KP horary number); off = the horary number is not used and the chart is a plain event chart for the time of asking (ascendant from the clock). Next to the toggle sits the **select "KP ၁–၂၄၉" / "KP ၁–၂၁၉၃"** which picks the table (249 sub rows or 2193 sub-sub rows).
   *Default state*: TSP **on** (the reference result for the default shows "ဟူးရားနံပါတ် · N"); when off the result header omits the number line and shows "ဟူးရားဇာတာ · အချိန်အလိုက်".
3. **"ဆန္ဒနက္ခတ်" number** (default **1** = the horary number): integer `1…249` or `1…2193` validated against the select; helper "ဆန္ဒနံပါတ် ရွေးပါ" with a **random** icon button.
4. Date / time / ayanamsa / city / N / E / TZ identical to natal (date and time prefilled **now**, because horary time = the moment of asking).
5. Submit **"ဟူးရားဇာတာတွက်မည်"**; loading caption **"Swiss Ephemeris ဖြင့် ဇာတာတွက်နေပါသည်…"**.
Horary maths: §26.9. Result: §12.12. Readings: §13.6.

### §11.3 Location picker modal [OBSERVED] (`LocationPicker`)
- Centred modal, scrim; title **"မြို့ရွေးချယ်ရန်"**, **×** close (top-right), search input placeholder **"မြို့အမည် ရိုက်ရှာပါ…"** (autofocus).
- List rows: `"{City}, {Country}"` bold + dim `UTC+6.5` on the right. Default first rows **Yangon, Mandalay, Naypyidaw, Taunggyi, Mawlamyine**, then the rest of Myanmar townships, then ~300 world cities. Background page dims.
- Filter is diacritic-insensitive, matches English **and** Burmese names; `cities.json` rows `{id,en,my,country,lat,lon,tz}`.
- Empty search result: "မတွေ့ပါ။ Lat/Lon ကို ကိုယ်တိုင်ထည့်နိုင်ပါသည်။" + a **"Custom"** row that keeps the typed text as the city label.
- Choosing a row closes the modal, fills Lat/Lon/TZ, persists `settings.city`.
- Data: `public/data/cities.json` (own list; use public-domain/GeoNames CC-BY data with attribution in `ASSETS.md`).

### §11.4 `#calculating` [OBSERVED]
Header sub-title "ဇာတာရလဒ်". Centre: 44px indigo spinner, bold caption **"Swiss Ephemeris ဖြင့် ဇာတာတွက်နေပါသည်…"** and, under it, the **name** (dim). Reference takes 15–25 s; yours runs in a worker (target < 1.5 s). Rules: show for ≥ 400 ms (avoid flicker); on engine error show a card "တွက်ချက်မှု မအောင်မြင်ပါ" + "ပြန်ကြိုးစားမည်" + "ပြင်ဆင်မည်" (back to `#entry` with fields intact) and log to console; on success `replace` to `#result/:id` (id = `crypto.randomUUID()`; stored in `sessionStorage` + IndexedDB, and in Supabase `charts` when signed in).

### §11.5 Saved-chart lists (KP, horary, Trisakka, M-Sann) [OBSERVED]
One repository, four presentations (`SavedChartsSheet`):
| Module | Entry point | Row layout [OBSERVED] | Click | Delete |
|---|---|---|---|---|
| KP natal | file icon in the name field → sheet **"သိမ်းထားသောမူလဇာတာများ"** | avatar initial · **name** · `D/M/YYYY · City` | **loads into the form** | **×** |
| KP horary | file icon in the question row → sheet **"သိမ်းထားသောဟူးရားဇာတာများ"** [DESIGNED title] | same + the horary number | loads into the form | × |
| Trisakka | collapsible **"📂 သိမ်းထားသော တြိစက္ကဇာတာများ (N)"** | line 1 `D/M/YYYY`, line 2 `D/M/YYYY · HH:MM` | **fills the form (no auto-calculation)** | × |
| M-Sann | tab **"သိမ်းထားသောဇာတာ (N)"** | card: bold title (name, or the date when unnamed) · subline `D/M/YYYY · {weekday}` | **opens** the saved result | **×** on the card |
**Reliability requirement** [OBSERVED defect: the reference lost Trisakka entries between sessions]: saved charts persist in **IndexedDB first** (instant, offline) and sync to Supabase table `charts` (`module` ∈ `kp-natal|kp-horary|trisakka|msann`) when signed in; conflict rule = last-write-wins by `updated_at`; deletes are soft (tombstone) until synced; the count `N` in labels comes from the merged list. Tests: save → reload page → still listed; sign-in on a second browser → merged list; delete offline → removed after reconnect.

### §11.6 Horary question picker `#horary-questions` [OBSERVED]
- Page title **"ဟူးရားမေးခွန်းများ"**; count line **"မေးခွန်း 260 ခု"** (the number = `bank.count`, never hard-coded); **search** input placeholder **"မေးခွန်းကို ရိုက်ရှာပါ"** (diacritic-insensitive, matches the Burmese text, English text and category).
- **Categories** (accordion sections or chips; the first eight are the observed order): **အထွေထွေ · ကျန်းမာရေး · အိမ်ထောင်ရေး · လူပုဂ္ဂိုလ်နှင့်စရိုက် · မိသားစု · လုပ်ငန်းအသစ် စတင်ခြင်း · လုပ်ငန်းအမျိုးအစား ရွေးချယ်ခြင်း · အမြတ်အစွန်းနှင့် ဝင်ငွေ · …** then the designed remainder (§9.8 lists all 17 with counts: အလုပ်အကိုင် · ပညာရေး · နိုင်ငံခြားခရီး · အိမ်ခြံမြေ · ယာဉ် · အမှုအခင်း · ပျောက်ဆုံးပစ္စည်း · သားသမီး · ဘာသာရေး/ယတြာ).
- **Row** = question text + `HouseBadges` (**supporting** houses green, **obstructing** houses red) — "each question maps to relevant/obstructing houses" [OBSERVED]. Selected row shows ✓. Tapping a row selects and returns.
- States: loading skeleton; empty search "မေးခွန်း မတွေ့ပါ။"; the default question is pre-selected.
- The question's houses drive the result (§12.12) and the readings (§13.6). **All 260 question texts are written fresh** (the reference's wording is not copied; the one default phrase "အလုပ်ရမလား၊ ဘယ်တော့လဲ?" is a UI default label and may be kept).
- Data: `public/data/horary-questions.json` — shape §9.8, validation tests P6.

## §12 KP result `#result/:id` [OBSERVED — the core screen]

### §12.0 Frame
**Header card** (always visible under the AppHeader, scrolls away): 
- Line 1: **name** (bold).
- Line 2: `01/01/2000 10:00:00` (date + time as entered).
- Line 3: `Yangon, Myanmar · UTC+6.5`.
- Two accent chips: **"↗ လဂ် ကုမ် 10° 01′"** (lagna sign Burmese + degrees/minutes) and **"◎ အယနံသ 23.7602°"** (4 decimals).
- Horary variant: first line **"ဟူးရားနံပါတ် · 1"**, chip **"လဂ် မိဿ 00° 00′"** (for number 1 the ascendant is the start of Aries).

**TabStrip** (sticky just under AppHeader, horizontally scrolling, **12 tabs in this exact order**):
`ဇာတာ ၁ | ဇာတာ ၂ | ဂြိုဟ် | ဘာဝ | ဒသာ | စိုးမိုးဂြိုဟ် | ဂြိုဟ်အကျိုးဆောင် | ဘာဝအကျိုးဆောင် | နည်းစနစ်များ | ဂြိုဟ်မြင် (အရှေ့) | ဂြိုဟ်မြင် (အနောက်) | ကံလဂ်`
Active tab = indigo text + 3px indigo underline; switching scrolls the active tab into view and keeps the page scroll at the strip. URL query `?tab=0..11` for deep links.

**FixedCTA on every tab** (above the sub-nav): natal → **"မူလဇာတာအဟောများကြည့်ရန်"** (→ `#readings/:id`); horary → **"ဟူးရားဇာတာအဟောများကြည့်ရန်"**. Free users: the CTA still shows; the reading screen shows the paywall (§24.5). Bottom padding of every tab = `--cta-bar-h`.

**Gating** — in the reference every tab was visible during the premium session; the Standard plan (see §24.2) includes tables/dasha/ruling/significators/aspects/Part-of-Fortune *positions* and excludes "ကံလဂ်အဟော", "အချိန်ရှာစနစ်" (transit time finder), "မွေးချိန်မှန်ရှာဖွေခြင်း" and "Ebook File ထုတ်ခြင်း". Implement per-feature gating by `entitlements` (`kp.finder`, `kp.fortuneReading`, `kp.rectification`, `kp.ebook`), with a lock overlay "🔒 Premium" that links to `#plans`. **[PENDING OBSERVATION]**: whether the finder card is hidden or locked on Standard — build as locked.

**Loading/empty**: each tab renders instantly from the stored `ChartResult`; the **transit finder** and the **transit chart** compute lazily with a `Spinner` ("…ဖတ်နေပါသည်…").

### §12.1 Tab 1 — "ဇာတာ ၁" (charts)
Controls card (four `Select`s; the mini-labels in the reference are the English words **Layout, Theme, View, House rotation**):
1. **Layout** (chart style): East Indian (**default**) · North Indian · South Indian · Circular · Bengali → persists `kpc:chartStyle`.
2. **Theme**: Classic · Midnight · Lavender · Emerald → `kpc:chartTheme` (§4.1).
3. **View**: **"ပုံမှန်အနေအထား"** (normal: radix and transit stacked as two separate cards) / **"မူလ + ကောဇာ"** (overlay: transit planets shown inside the radix chart, tinted `--c-accent`, prefixed "T").
4. **House rotation**: options **"၁ တန့်ဘာဝ" … "၁၂ တန့်ဘာဝ"** — choose which house is drawn as the **first** house (bhava rotation); default 1. Rotation changes house numbers and the order in which houses are drawn but **not** planet positions. Details in §27.6.

**Chart cards** (`ChartCard`, boxed diamonds [OBSERVED]):
- Card 1 title **"မူလဇာတာ"** (radix, computed at birth).
- Card 2 title **"ကောဇာဇာတာ"** (transit, computed for **now** at the chart's location, auto-refresh every 60 s only while the tab is visible). Horary results have **no transit card** [OBSERVED].
- Each card: SVG chart, then legend row **"● လ · လဂ်"** (the Moon and Lagna markers) and **"↶ R · နောက်ပြန်"** (retrograde marker); retrograde planets drawn in `--c-retro` (red); house/cusp labels as **Roman numerals** (I–XII) in `--c-house-no`; planet label = Burmese short name + `deg°` (e.g. `ဂါ 03°`), stacked inside the house; Asc marked with a small "လ" (lagna) tag; Moon with a filled dot.
- Tap a planet = tooltip card (name, sign, star lord, sub lord, house). Tap a house = highlight + tooltip (cusp degree, sign lord).

**Transit time finder card** (below the charts; **Premium feature `kp.finder`**) titled **"◷ ကောဇာ ရာသီ/နက္ခတ်/ဘုတ္တိ အချိန်ရှာရန်"**:
1. **Planet `Select`** [OBSERVED] (နေ လ ဂါ ဟူး ပူး ကြာ စနေ ရာဟု ကိတ်; default Moon) and the button **"◷ အချိန်ရှာမည်"** [OBSERVED] — the search runs **on button press** (worker), not on every change.
2. **Weekday strip** [DESIGNED]: 7 chips (တနင်္ဂနွေ…စနေ) = next 7 days; tapping a day filters the table to that day.
3. **Result table** (`DataTable`): columns **start date/time** | **ရာသီသခင်** | **နက္ခတ်သခင်** | **ဘုတ္တိသခင်** — one row each time the chosen planet changes its **sub lord** (and therefore also when star or sign changes). Rows cover the next 7 days from now (configurable 1–30 days). Time `DD/MM HH:MM`. Highlight the row that is current. Algorithm: §26.8.
4. Empty: "ရွေးထားသော ဂြိုဟ်အတွက် ပြောင်းလဲမှု မရှိပါ။"

### §12.2 Tab 2 — "ဇာတာ ၂" (summary)
Three stacked blocks:
1. **"ဇာတာအချက်အလက်များ"** key/value panel: name, birth date/time, place, lat/lon, TZ, ayanamsa name + value, node type, sidereal time, weekday, lagna sign/degree, Moon sign/nakshatra/pada, birth star + dasha balance.
2. **"စိုးမိုးဂြိုဟ်များ"** (ruling planets, compact: the 7 rows from §26.6 as chips).
3. Two compact tables — **ဂြိုဟ်ဇယား** (planet | sign | star | sub) and **ဘာဝဇယား** (house | sign | star | sub) using the lord-abbreviations. Plan note: the Standard plan lists "ဂြိုဟ်/ဘာဝ ရာသီ၊ နက္ခတ်၊ ဘုတ္တိ၊ ဝိဘုတ္တိဇယား" so this is available to free+standard.

### §12.3 Tab 3 — "ဂြိုဟ်" (planets table)
`DataTable` with **sticky first column** and columns, in order: **ဂြိုဟ်** (planet short name, with "(ဝ)" and red when retrograde) · **အံသာ/မိနစ်** (`DD°MM′` within sign, and an optional second line `SS″`) · **ရာသီ** (sign-lord short name) · **နက္ခတ်** (star lord) · **ဘုတ္တိ** (sub lord) · **ဝိဘုတ္တိ** (sub-sub lord). Row order: **နေ, လ, ဂါ, ဟူး, ပူး, ကြာ, စနေ, ရာဟု(ဝ), ကိတ်(ဝ)** (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu). A `Select` above lets the user show the **sign name** instead of the sign lord ("ရာသီအမည်ပြမည်" toggle, designed). Tap a row = bottom sheet with the full detail (longitude, speed, house, owns, nakshatra number/pada).

### §12.4 Tab 4 — "ဘာဝ" (houses table)
Same columns for the **12 cusps** (label "၁ တန့်" … "၁၂ တန့်", values from Placidus cusps). Extra rightmost columns **(designed)**: "ဘာဝထဲရှိဂြိုဟ်" (occupants) and "ပိုင်ဆိုင်သူ" (owner). Note under the table: "KP သည် Placidus ဘာဝခွဲကို သုံးသည်" (Placidus).

### §12.5 Tab 5 — "ဒသာ" (Vimshottari)
1. Card **"⌛ မွေးစဉ် ဒသာအခြေခံ"** — lines: **"နက္ခတ် ၁၅ · ရာဟု"** (birth nakshatra number + lord) and **balance "6 နှစ် 4 လ"** (years + months, rounded down; days in a second line "၁၀ ရက်"). 
2. **Green card** (`--ok-bg`, `--ok-line`) **"လက်ရှိ အသက်ဝင်နေသော ဒသာ"** — four lines **မဟာဒသာ / ဘုတ္တိ / အန္တရ / သုခုမ** (the reference's English abbreviations MD/AD/PD/SD; the running period is **highlighted** in the accordion too), each "lord · dd/mm/yyyy → dd/mm/yyyy", for the moment of viewing (for horary: the moment of the question).
3. **Accordion** of **all 9 mahadashas** (first one starts at birth minus elapsed part): each row = lord · `dd/mm/yyyy – dd/mm/yyyy` · `N နှစ်`, **⌄ chevron**; expanding lazily shows 9 bhuktis (same format); each bhukti row can expand to antara (9) and then sookshma (9). The currently running periods are highlighted green and auto-expanded on first open. 
4. **Empty/edge**: if the birth is < the first dasha, the first row displays the **remaining** length only ("ကျန်ရှိ").
Engine: §26.3, shape §9.3. **Dates are shown in the chart's own timezone**.

### §12.6 Tab 6 — "စိုးမိုးဂြိုဟ်" (ruling planets)
**Two blocks** [OBSERVED]: first for the **radix** (birth moment), second for **transit — now** (title "ယခု ကောဇာ"). Each block is a table of **7 rows**, in this order:
1. နေ့သခင် (day lord)
2. စန်းသခင် (Moon sign lord)
3. စန်းစီးနက္ခတ်သခင် (Moon star lord)
4. စန်းစီးဘုတ္တိနက္ခတ်သခင် (Moon's sub lord)
5. လဂ်သခင် (lagna sign lord)
6. လဂ်စီးနက္ခတ်သခင် (lagna star lord)
7. လဂ်စီးဘုတ္တိနက္ခတ်သခင် (lagna sub lord)
Value column = Burmese planet short name; a coloured dot shows retrograde/combust (designed). Below each block, a **"ရှုထောင့်ပေါင်းချုပ်"** line (designed): the de-duplicated list in strength order (lagna star/sub first, then Moon, then day lord) for quick use.

### §12.7 Tab 7 — "ဂြိုဟ်အကျိုးဆောင်" (planet significators)
Table columns [OBSERVED]: **ဂြိုဟ်** · **L1 (အကြီးဆုံး)** · **L2 (ဒုတိယ)** · **L3 (တတိယ)** · **L4 (စတုတ္ထ)** · **ကိုယ်စားလှယ်ဂြိုဟ်** (agent planet = the planet whose house occupation/ownership is used when the planet is conjunct/in aspect or when it stands in the star of **Rahu/Ketu** — Rahu/Ketu act for their sign-lord, conjunct planets and aspects; see §26.5). Cell content: comma-separated house numbers. A **method select** ("နည်းစနစ် ရွေးရန်" with default လေးဆင့်အကျိုးဆောင်) lives on tab 9 and applies to this tab too. Pills "L1…L4" have a tooltip explaining the level.

### §12.8 Tab 8 — "ဘာဝအကျိုးဆောင်" (house significators)
Per-house table: **ဘာဝ** (၁…၁၂ တန့်) · **L1 … L4** (lists of **planets**) as short Burmese names, deduplicated within a house, ordered by strength. Tap a house = card with the plain-language "meaning of the house" (own text, 12 short entries).

### §12.9 Tab 9 — "နည်းစနစ်များ" (methods)
- `Select` **"နည်းစနစ် ရွေးရန်"** with 7 options, [OBSERVED]: **လေးဆင့်အကျိုးဆောင်** (default) · **နဒီ** · **S. P. Khullar** · **K. Baskaran** · **A. Devaraj** · **Multi Stellar** · **အဆင့်ငါးဆင့်**.
- On change **both tables** (planet significators and house significators, same columns as tabs 7 and 8) are **recomputed and rendered below the select** [OBSERVED: "shows both tables recalculated"].
- Rule definitions for the 6 non-default methods were **not observed** → **[PENDING OBSERVATION]**; implement from `significator-methods.json` (§26.5 gives sensible definitions: Nadi = star-lord only incl. conjunct/aspect; Khullar = 4-step with Rahu/Ketu as agents; Baskaran = star-lord first then occupant then owner; Devaraj = L1 star-of-occupant + L2 occupant + L3 star-of-owner + L4 owner but cusp-sub-lord weighted; Multi-Stellar = also counts planets in stars of conjunct planets; 5-step = four-step + planets in the **sub** of the occupant). Document the chosen definition next to each option.

### §12.10 Tabs 10 and 11 — aspects [OBSERVED]
**Tab 10 "ဂြိုဟ်မြင် (အရှေ့)" — Vedic (eastern) aspects.** Two sections with these headings:
1. **"ဂြိုဟ် အချင်းချင်း အမြင်များ"** (planet-to-planet): grouped by the aspecting planet; each entry **"{planet} ({n} တန့်)"** or the longer line form **"{planet} → {planet} ({n} တန့်)"** (the reference shows e.g. **"ကြာသပတေး → တနင်္ဂနွေ (9 တန့်)"**: Jupiter aspects the Sun, Sun being the 9th sign from Jupiter). Planet names in full weekday names (တနင်္ဂနွေ, တနင်္လာ, အင်္ဂါ, ဗုဒ္ဓဟူး, ကြာသပတေး, သောကြာ, စနေ, ရာဟု, ကိတ်).
2. **"ဂြိုဟ်မှ အိမ်များသို့ အမြင်များ"** (planet-to-house): each planet with its aspected houses, entries **"{planet} ({n} တန့်)"** per house.
**Aspect sets [OBSERVED]**: Mars **4, 7, 8**; Jupiter **5, 7, 9**; Saturn **3, 7, 10**; **Rahu and Ketu 5, 7, 9** (so node aspects are **on by default**; remove the old `aspects.nodes` option); all others (Sun, Moon, Mercury, Venus) **7 only**.
Rule: planet A aspects sign B when `((B − A) mod 12) + 1 ∈ set(A)` (sign-based); planet→planet counts a planet standing in the aspected sign; planet→house counts houses by the **house whose cusp sign** is the aspected sign (and, for KP, also lists houses by cusp arcs — implement sign-based and mark with `data-basis="sign"`). Output numbering is the `+1` count. Golden list: §26.12.

**Tab 11 "ဂြိုဟ်မြင် (အနောက်)" — Western aspects.**
- Table of pairs with the type label shown in Burmese/English as in the reference: **ပူးယှဉ်** (conjunction 0°), **Trine** (120°), **Sextile** (60°), **Square** (90°), **Opposition** (180°). **Conjunction is included** [OBSERVED]. Orbs (designed): conjunction 8°, trine 8°, square 8°, opposition 8°, sextile 6°. Columns: ဂြိုဟ် A · အမြင်အမျိုးအစား · ဂြိုဟ် B · orb (`DD°MM′`) · applying/separating chip [DESIGNED]. Sidereal longitudes; Sun–Saturn only (nodes excluded); sorted by orb ascending; empty "ရှုထောင့်မတွေ့ပါ။".
- **Legend box "အမြင်အညွှန်းများ (Aspect Legend)"** [OBSERVED] below the table (`AspectLegend`): **Trine (120°) အလွန်ကောင်း · Sextile (60°) အဆင်ပြေ · Square (90°) အတိုက်အခံ · Opposition (180°) အားပြိုင်** (+ designed line for ပူးယှဉ်: "ပေါင်းစည်း၊ အားကောင်း/အားနည်းသည် ဂြိုဟ်အလိုက်"). Type chips use colours: trine/sextile green, square/opposition red, conjunction indigo.

### §12.11 Tab 12 — "ကံလဂ် (Fortuna)" [OBSERVED]
Title **"ကံလဂ် (Fortuna)"**; `FortunaCard` with **5 cells** in this order: **တည်နေရာ** (sign + degrees, e.g. **"ဓနု 09°04′"** → `DD° MM′` format), **ရာသီသခင်**, **နက္ခတ်သခင်**, **ဘုတ္တိသခင်**, **ဝိဘုတ္တိသခင်**. Golden chart: Sagittarius 9°04′08″, sign lord Jupiter, star lord Ketu, sub lord Jupiter, sub-sub lord Rahu. Formula and day/night rule: §26.7. A one-line own-words explanation under the card. **"ကံလဂ်အဟော"** (interpretation) is **Premium** (`kp.fortuneReading`) → locked card with a 3-line teaser; **"မွေးချိန်မှန်ရှာဖွေခြင်း"** (rectification) is Premium and lives in the readings list (topic 11, §13.2).

### §12.12 Horary result specifics [OBSERVED]
Same 12 tabs and frame as natal, with these differences:
- Header: **"ဟူးရားနံပါတ် · N"**, chip **"လဂ် {sign} DD° MM′"**, chip **"အယနံသ {v}°"** (observed **24.1363°** on 2 Dec 2026 = KP New; test §26.1).
- Chart card title **"ဟူးရားဇာတာ"** only. In the place of the transit card the note **"ဟူးရားဇာတာတွင် သီးခြားကောဇာဇာတာ မပြပါ။"** is shown (and the "မူလ + ကောဇာ" View option is disabled).
- A **question card** above the tabs (own design): the chosen question, its `HouseBadges` (support green / obstruct red), the horary number and range.
- CTA on every tab: **"ဟူးရားဇာတာအဟောများကြည့်ရန်"** → §13.6.
- **Ruling planets** tab uses the moment of the question.

### §12.13 Acceptance (UI-level, golden chart `ChartInput` in §26.12)
- Header chips read exactly "↗ လဂ် ကုမ် 10° 01′" and "◎ အယနံသ 23.7602°".
- 12 tabs in the order above; keyboard arrow keys move between tabs; `aria-selected` correct.
- Tab 5 shows birth star "နက္ခတ် ၁၅ · ရာဟု" and balance "6 နှစ် 4 လ".
- Tab 12 shows "ဓနု 09°04′".
- Tab 10 contains the line "ကြာသပတေး → တနင်္ဂနွေ (9 တန့်)".
- Retrograde planets are red and carry "(ဝ)"; Rahu and Ketu always carry it.
- Horary result for number 1 shows "လဂ် မိဿ 00° 00′".

## §13 KP readings `#readings/:id` and Ebook export

### §13.1 Screen frame [OBSERVED]
Header sub-title **"KP မူလဇာတာအဟောများ"** (natal) / **"ဟူးရားဇာတာအဟောများ"** (horary). Intro line under the header: **"{name} · အဟောခေါင်းစဉ်ကိုရွေး၍ အဟောနှင့် ဇာတာသုံးသပ်ချက်ကို ဖတ်ပါ။"** [OBSERVED]. Content (natal): a `Select` **"အဟောအမျိုးအစားရွေးရန်"** (default = first topic) → below it the **stacked cards** for the selected topic; at the very bottom the Ebook card (§13.4). No share, no print — **only Ebook export** [OBSERVED].

### §13.2 The 13 topics (exact order, labels [OBSERVED])
1 ရုပ်ရည်သွင်ပြင်ခန့်မှန်းချက်များ · 2 သက်တမ်းနှင့် ကျန်းမာရေး · 3 အလုပ်အကိုင်နှင့်ဓနဉစ္စာ · 4 ထီပေါက်ကံ · 5 နေအိမ်ပိုင်ဆိုင်မှုကံ · 6 ယာဉ်ကားပိုင်ဆိုင်မှုကံ · 7 ပညာရေး · 8 အိမ်ထောင်ရေး · 9 သားသမီးနဲ့ မိသားစုအကျိုး · 10 နိုင်ငံခြားခရီး · 11 မွေးချိန်မှန်ပြန်ရှာခြင်း · 12 ဇာတာရှင်အတွက် ကံကောင်းစေမယ့် ကျောက်မျက်ရတနာ · 13 ဘဝအောင်မြင်ရေးလမ်းညွှန်

Topic 3 sub-sections [OBSERVED]: **ချမ်းသာကြွယ်ဝမှုအဆင့်အတန်း · ဝင်ငွေရနိုင်တဲ့လမ်းကြောင်းများနဲ့ အကျိုးပေးအလုပ်အကိုင် · အလုပ်အကိုင်အပြောင်းအလဲနှင့် တိုးတက်မှု · အကြွေးနှင့် ငွေကြေးဖိအား**. For the other 12 topics, define 3–5 sub-sections each in `kp-topics.json` **[DESIGNED]** (e.g. marriage: spouse nature · timing of marriage · harmony · obstacles; health: constitution · weak areas · longevity band · precautions). **[PENDING OBSERVATION]**: sub-section titles of the other topics.

### §13.3 Card anatomy [OBSERVED]
For each sub-section one **card**:
1. **Sub-heading** (bold, indigo).
2. **"အဟော" box** (tinted `--surface-tint`, radius 14): **1–3 paragraphs** of interpretation text.
3. **Collapsible row "ဇာတာသုံးသပ်ချက် ›"** (collapsed by default; chevron rotates): the **astrological reasoning** — which cusp/sub lord/significators/dasha were used and the verdict logic, shown as a short bullet list with house numbers and planet names (generated from the same data, deterministic).
4. **Button "▣ ဤအဟောကို Ebook ထုတ်ရန်"** — exports this one topic (§13.4).

**Content generation (own words, deterministic, no AI at runtime)** — `engine/kp-readings.js`: for each sub-section a **rule** in `public/data/readings/{topic}.json`:
```json
{ "id":"career.wealth-level","title":{"my":"ချမ်းသာကြွယ်ဝမှုအဆင့်အတန်း","en":"Level of prosperity"},
  "inputs":["cuspSub:2","cuspSub:11","sigOfCuspSub:2","dashaLord"],
  "rules":[ {"if":"sigOfCuspSub(2) ∩ {2,6,10,11} ≥ 2","text":"career.wealth.high"},
            {"if":"sigOfCuspSub(2) ∩ {2,6,10,11} == 1","text":"career.wealth.mid"},
            {"else":true,"text":"career.wealth.low"} ],
  "reasonTemplate":"2 တန့်၏ ဘုတ္တိသခင် {{sub}} သည် {{houses}} ဘာဝများကို ကိုယ်စားပြုသည်။" }
```
Texts live in `readings/{topic}.{my,en}.json` as arrays of **variants** (3 per outcome) chosen by a stable hash of the chart id so repeated opens never change. **Write all texts fresh.** Keep each paragraph 40–90 words.

### §13.4 Ebook export [OBSERVED UI; DESIGNED implementation]
**UI block (`EbookBlock`)** at the bottom of each readings page [OBSERVED]:
- Natal: title **"KP မူလဇာတာ ဟောစာတမ်း Ebook"** · **"🎨 စာအုပ်အဖုံးအရောင်"** swatch row · button **"▣ မူလဇာတာ ဟောစာတမ်းထုတ်ရန်"**.
- Horary: title **"KP ဟူးရားဇာတာ ဟောစာတမ်း Ebook"** · same swatch row · button **"▣ ဟူးရားဇာတာ ဟောစာတမ်းထုတ်ရန်"**.
- Per-topic button on every card: **"▣ ဤအဟောကို Ebook ထုတ်ရန်"** (exports only that topic).
- Output is a **PDF export with the chosen cover colour** [OBSERVED]. Premium feature `kp.ebook` (the Standard plan crosses "Ebook File ထုတ်ခြင်း"): non-entitled users see the lock overlay with "Plans ›".
**Cover colour**: 8 swatches (tokens `--cover-1…8`): indigo `#4f46e5`, purple `#7c3aed`, emerald `#047857`, rose `#e11d48`, amber `#d97706`, teal `#0f766e`, slate `#334155`, crimson `#b91c1c`; the selected swatch has a ring + ✓; persisted in `kpc:coverColor`; the swatch row is a radio group (`aria-checked`).
**Export spec (`EbookExportSpec`, §9.10)** — `buildEbook(spec) → HTMLDocument`:
1. **Cover page**: full-bleed cover colour, gold hairline frame, title ("KP ဇာတာဟောစာတမ်း" / "KP ဟူးရားဇာတာဟောစာတမ်း" / "တြိစက္ကဇာတာ ဟောစာတမ်း"), chart owner name, birth/question data (date, time, place), `{{APP_NAME}}` + version, own crescent logo.
2. **Table of contents** with page numbers (CSS `target-counter` or computed after layout).
3. **Chart page(s)**: radix chart (current style/theme forced to print-safe tokens), planet table, house table; for horary: the question, number, chart and the verdict.
4. **Dasha table** (natal) / **ruling planets + timing windows** (horary).
5. **Readings**: all 13 topics in order (natal) or the verdict + rationale steps + timing (horary), one section per sub-heading with its "အဟော" and the **ဇာတာသုံးသပ်ချက်** reasoning expanded; or only the chosen topic for the per-topic export.
6. **Disclaimer page** and **page numbers** in the footer.
Layout: `@page{size:A5;margin:14mm}`, headings in Noto Sans Myanmar embedded with `@font-face`, `break-inside:avoid` on cards.
**Delivery**: render into a hidden `<iframe>`, set `document.title = "{name}-{YYYYMMDD}-kp-natal"` (horary: `kp-horary-{N}`), call `iframe.contentWindow.print()`; toast "PDF အဖြစ် သိမ်းဆည်းရန် Print → Save as PDF ကိုရွေးပါ". Print-to-PDF is the contract (no PDF library needed).
**Tests**: `buildEbook` for the golden chart contains a cover with the chosen colour, a TOC with 13 topic entries, ≥ 13 reading sections, page-break CSS, and no `<script>`; per-topic export contains exactly one topic; locked users cannot call `buildEbook` (guard test).

### §13.5 States
Loading rule evaluation < 50 ms (no spinner). Locked topics (free plan): the select shows 🔒 on topics 3–13 **[DESIGNED]**; **[PENDING OBSERVATION]**: whether free users can open any topic.

### §13.6 Horary readings `#readings/:id` (horary) [OBSERVED structure]
Header sub-title **"ဟူးရားဇာတာအဟောများ"**. There is **no topic select** — the topic is the chosen question. Content, top → bottom:
1. **Question card**: question text, number "ဟူးရားနံပါတ် · N", `HouseBadges`.
2. **`VerdictCard` — "အဟော"** [OBSERVED]: one **verdict paragraph** (own words) + a status chip **ဖြစ်နိုင် / ရောနှော / မဖြစ်နိုင်** (yes / mixed / no) [chip DESIGNED].
3. **Collapsible "ဇာတာသုံးသပ်ချက်"** (`RationaleSteps`) = the **KP rationale** as **numbered steps** [OBSERVED: question houses e.g. **2, 6, 10, 11 supporting vs 5, 8, 12 obstructing**; first step is a sincerity check **"၁။ မေးခွန်းဟာ တကယ်စိတ်ထဲက မေးတာလား။"**]. Steps (own wording):
   - **၁။ Sincerity / radicality check** (starts with the question above) — checks in §26.9b (ascendant degree window, Moon condition, ruling-planet agreement). A failed check does not hide the verdict; it adds a caution line.
   - **၂။ Question houses** — lists the supporting and obstructing houses of the question.
   - **၃။ Cusp sub-lord analysis** — the sub lord of the primary cusp, its star lord, and the houses it signifies by the four levels, scored against support/obstruct (§26.9b).
   - **၄။ Verdict** — how the scores lead to ဖြစ်နိုင် / ရောနှော / မဖြစ်နိုင်.
   - **၅။ Timing** — dasha/bhukti/antara windows of the significators and the **ruling planets** at the moment of the question (§26.9b); first matching window(s) with dates.
4. **`EbookBlock` horary** (§13.4).
**All sentences are own-written templates** (`readings/horary.{my,en}.json`, ≥ 3 variants per outcome, stable hash selection like §13.3); the structure above is the only thing taken from the reference.

## §14 Numerology `#numerology` [OBSERVED]

### §14.1 Input screen
Header sub-title "ဂဏန်းဗေဒင်". Layout:
1. **Digit chips 1–9** across the top (decorative + tappable: tapping a digit opens a bottom sheet with that digit's meaning, own text).
2. Headline **"ဂဏန်းများထဲက သင့်ဇာတာ"** and description **"မွေးသက္ကရာဇ်၊ အမည်နဲ့ နှစ်အလိုက် သင့်အတွက် အဟောများ"**.
3. Card **"▦ တွက်ချက်ရန် အချက်အလက်"** with: `DateTriple` (ရက်/လ/နှစ်), **"အမည် (English)"** (Latin letters; strip non-letters; uppercase for calculation), **"ဟောမည့်နှစ်"** (default = current year; range 1900–2200).
4. **Paywall strip** when not entitled: **"✦ ၁ ကြိမ်တွက်လျှင် ၅၀၀ ကျပ် (သို့) Numerology Premium Plan"** + link **"Plans ›"**. (The price is read from `plans.json: pricing.numerologyPerUse`; 500 ကျပ် [OBSERVED].) Premium: `PremiumLine` instead.
5. Buttons: primary **"✦ ဂဏန်းဇာတာတွက်မည်"** and a square secondary **"▦"** (opens the Lo Shu legend sheet).
6. **Sub-nav**: **တွက်ရန်** · **💳 Plans**.
**Pay-per-use flow** (designed): pressing calculate when not premium → confirm dialog "၅၀၀ ကျပ် နုတ်ယူမည်" → RPC `consume_wallet('numerology',500)` (atomic; fails with "လက်ကျန်ငွေ မလုံလောက်ပါ" → shows top-up link) → compute.

### §14.2 Loading
Button text becomes **"✦ တွက်ချက်နေပါသည်…"** (disabled) for ~15 s in the reference (yours: instant, but keep the text for ≥ 600 ms).

### §14.3 Result — swipeable sections [OBSERVED: 30 sections for the test DOB]
- Top row: link **"← အသစ်ပြန်တွက်ရန်"** and the counter **"{i} / {total}"** in **Burmese numerals** (observed **"N / ၃၀"**; the total is `sections.length`, which was 30 for the observed input).
- A horizontally scrolling **navigation row labelled "ဟောစာတမ်းများ"** with one chip per section (active = filled indigo); below it one **card** per section; swipe/chevrons/arrow keys move prev/next; the chip row auto-scrolls to the active chip.
- **Section list (order) [OBSERVED composition; exact order of the middle items PENDING]** — build `sections` from the result like this:
  1. **ဂဏန်းဇာတာ** — Lo Shu birth grid (§below).
  2. **အမည်ဇာတာ** — name grid (3×3, same layout) built from the Pythagorean letter values, with three number badges **စိတ်ဝိညာဉ်** (soul = vowels), **ပြင်ပ** (outer = consonants), **အမည်ကိန်း** (name number = all letters).
  3. **အုပ်စိုးကိန်း {N}** · 4. **မွေးရက်ကိန်း {N}**.
  5. (if the DOB contains a 0) **သုည၏ အဓိပ္ပာယ်**.
  6. **Per-digit readings** — one card for every distinct digit 1–9 present in the DOB grid (title e.g. "ဂဏန်း ၅ …").
  7. **Plane readings** — three cards for the Lo Shu **rows**: **စိတ်ပိုင်း** (mental: row 3-6-9), **စိတ်ခံစားမှု** (emotional: row 2-5-8), **ရုပ်ပိုင်း** (physical: row 1-4-7), each showing **"• {n} လုံး"** (how many digits of the DOB fall in that row).
  8. **Arrow cards** — named arrows, e.g. **"ပြတ်သားမှုမြှား (၁၅၉)"** [OBSERVED] (1-5-9) and **"သံသယမြှား (၃၅၇)"** [OBSERVED] (3-5-7); other six names own-written **[DESIGNED]**: 1-2-3 စီမံကိန်းမြှား, 4-5-6 ဆန္ဒမြှား, 7-8-9 လုပ်ဆောင်မှုမြှား, 1-4-7 လက်တွေ့မြှား, 2-5-8 စိတ်ခံစားမှုမြှား, 3-6-9 ဉာဏ်ရည်မြှား. Present arrows show "…မြှား", missing ones show "…မြှား မပါ".
  9. **"{YYYY} • ပုဂ္ဂိုလ်ရေးနှစ် {N}"** — personal year [OBSERVED title pattern, forecast year in Burmese digits as typed].
  10. **12 personal months** — the 12 monthly numbers/readings (observed as part of the 30; one card per month or one card with 12 rows — **[PENDING OBSERVATION]**; build as 12 rows inside one card unless Kxant prefers 12 cards).
  11. **4 pyramid peaks (အထွတ်အထိပ် ၁–၄)** — each shows **age and calendar year**, e.g. "အသက် ၂၉ ({year})" [OBSERVED format "age (year)"].
  12. **စိတ်ဝိညာဉ်တွန်းအားကိန်း** (soul urge) [OBSERVED].
  Plus (designed) life path / challenges as extra rows inside card 3/4 so the count stays data-driven.
  **Count rule**: `total = 4 + (hasZero?1:0) + distinctDigits + 3 + arrowCards + 1 + 1 + 4 + 1` where `arrowCards` = number of arrow cards you decide to show; the reference gave 30 for its test DOB. Do **not** hard-code 30; test only `counter === "{i} / {total}"` and that `total === sections.length`.
- **Card 1 "ဂဏန်းဇာတာ" — the Lo Shu grid** [OBSERVED]: a **3×3 grid with rows `3 6 9 / 2 5 8 / 1 4 7`**; every cell shows the digit **repeated by its count** in the DOB (observed e.g. `11`); **present digits highlighted**, absent ones faint. Beside/below: the two cards **အုပ်စိုးကိန်း** and **မွေးရက်ကိန်း** with large numbers.
- Every card body = visual (grid/badge), **"အဟော"** 2–3 paragraphs (own words; `numerology.my.json`), optional "တွက်ပုံ" arithmetic line (Burmese digits, e.g. "၁+၅+၀+၈+၁+၉+၉+၁ = ၃၄ → ၇").
- **Pyramid card**: value, age range, calendar year (`birthYear + age`), challenge number (designed), 2-paragraph text.
- **Personal-year card**: value, the year, mini 9-year strip, months.
- **Green banner** on the form when entitled: **"✓ Numerology Premium အသုံးပြုနေပါသည် (အကန့်အသတ်မရှိ)"**; loading text on the button **"✦ တွက်ချက်နေပါသည်…"**; bottom sub-nav **▦ တွက်ရန် / 💳 Plans**.
Engine: §26.10; example data §9.5; the numeric golden example is in §26.12.


## §15 Trisakka (Vedic) charts `#trisakka` [OBSERVED]

### §15.1 Input screen
Header sub-title "တြိစက္ကဇာတာ"; **sub-nav** `တွက်ရန် · Plans`. One card: **ဇာတာရှင်အမည်** · segmented **ကျား / မ** · `DateTriple` ရက်/လ/နှစ် · **မွေးချိန်** · **မွေးဖွားရာမြို့** (in the reference a **`<select>`** of cities; build the shared `LocationButton`/picker, keep the label) · button **"တြိစက္ကဇာတာတွက်မည်"**. Under the form: collapsible **"📂 သိမ်းထားသော တြိစက္ကဇာတာများ (N)"** with rows **`D/M/YYYY`** + **`D/M/YYYY · HH:MM`** and **×**; clicking a row **fills the form without calculating** [OBSERVED] (§11.5; persistence must be reliable — the reference lost entries). Free-plan cap 5 **[DESIGNED]**. Ayanamsa = Lahiri (`trisakka.ayanamsa` setting).

### §15.2 Result tabs [OBSERVED order] (pill tabs, horizontal scroll)
**ရာသီ · ဘာဝ · နဝင်း** | **ဝဂ္ဂစက်များ** | **ဂုဏ်အဆင့် & ဗလ** | **ဝိံသောတ္တရီဒသာ** | **ယုဂ် & အဟောအပြည့်အစုံ**; and under the tabs the button **"📘 တြိစက္က Ebook ထုတ်မည်"** (premium; print pipeline §13.4 with a Trisakka document).
**Plan matrix [OBSERVED]** — *Free* (badge "✓ လက်ရှိအသုံးပြုနေသော Plan", price line **"၀ ကျပ် / တစ်လ"**): ✓ ရာသီ၊ ဘာဝ၊ နဝင်းစက် · ✓ ကောဇာဇာတာ · ✓ စာညှင်း · ✓ Chart Design · ✓ ဂြိုဟ်တို့ရာသီဂုဏ်အဆင့် · ✓ ဇာတာအချက်အလက်အသေးစိတ်၊ ဒသာ/ဂြိုဟ်မြင်ဂြိုဟ်ယှဉ် · ✓ ဂြဟဗလ · ✓ ဘာဝဗလ; ✗ **ဝဂ္ဂစက်များ · ဗလ အဟော · မူလဇာတာဟောစာတမ်း · ယုဂ်အဟော · ဒသာ/ကောဇာ အဟော · Ebook**. So: tabs 1, 3 (tables) and 4 (dasha table) are free; tab 2 (ဝဂ္ဂစက်များ), the readings in tab 5, Ebook and long readings are paid (`tri.paid`).

### §15.3 Tab 1 — ရာသီ · ဘာဝ · နဝင်း [OBSERVED]
Three stacked `ChartCard`s with these titles: **ရာသီစက် (D1)**, **ဘာဝစက်** (carries a two-way toggle **KP / South Indian** [OBSERVED]: KP = planets placed by Placidus cusps in the selected chart style; South Indian = bhava chart drawn in the South Indian layout using sign-based bhava), **နဝင်းစက် (D9)**. Also: **ကောဇာဇာတာ**, **စာညှင်း** (free-text notes saved with the chart), chart style/theme selects (same lists as KP, labels "Layout / Theme").

### §15.4 Tab 2 — ဝဂ္ဂစက်များ
Grid of the main vargas (D1, D2, D3, D4, D7, D9, D10, D12, D16, D20, D24, D27, D30, D40, D45, D60) as small chart cards; tap = open on `#vargas`. **[PENDING OBSERVATION]** — the reference **hung (> 60 s)** on this tab. **Our build must compute vargas in the worker (§26.0) and render progressively** (cards appear as each varga arrives; per-card skeleton).

### §15.5 Tab 3 — ဂုဏ်အဆင့် & ဗလ [OBSERVED table]
Title **"ဂြိုဟ်တည်နေရာ၊ ရာသီဂုဏ်အဆင့် နှင့် ဂြဟဗလ"**; table columns **ဂြိုဟ် | ရာသီ/အံသာ | ဘာဝ | နဝင်း | နက္ခတ် | ဂုဏ်အဆင့်**; the dignity cell takes the values **သာမန်** (neutral), **အိမ်ရှင်** (own sign), **ဥစ္စ** (exalted), **နိစ** (debilitated) — plus **မူလတြိကုဏ်**, **မိတ်**, **ရန်** (from the extended rules, [DESIGNED]). Below: **ဂြဟဗလ** (Shadbala) table and **ဘာဝဗလ** table (free: numbers; paid: readings) §26.13.

### §15.6 Tab 4 — ဝိံသောတ္တရီဒသာ [OBSERVED]
Title **"ဝိံသောတ္တရီ ဒသာစနစ်"**; table columns **မဟာဒသာ | ဒသာအစ | ဒသာအဆုံး**, **9 rows**, dates **DD/MM/YYYY** (local). Paid: dasha readings. Rows expand to bhukti (designed). Moon in Lahiri sidereal.

### §15.7 Tab 5 — ယုဂ် & အဟောအပြည့်အစုံ
**Yoga cards** [OBSERVED examples **"✦ ဂဇကေသရီယုဂ်"**, **"✦ ဗုဓာဒိတျယုဂ်"**]: gold "✦" + name, planets chip, 2–3 sentence explanation (own words), strength tag. ≥ 30 yogas §26.14. The reference **hung** here too → worker + incremental render. Paid: **ယုဂ်အဟော** and the long **အဟောအပြည့်အစုံ**. **[PENDING OBSERVATION]**: exact section list of the long reading (built per §13.3).
## §16 M-Sann (Myanmar traditional) `#msann` [OBSERVED]
Header **"M-Sann (မြန်မာ့ရိုးရာ)"**. Tab strip [OBSERVED]: **ဆန်းတွက်ရိုး · အင်္ဂဝိဇ္ဇာ · ပြက္ခဒိန် · မဟာကာလကြီး · သိမ်းထားသောဇာတာ (N) · Plans** (Plans opens `#plans` on **"မြန်မာ့ရိုးရာ Plans"**). Charts are **auto-saved** after each ဆန်းတွက်ရိုး calculation (`N` in the tab label = saved count).
**Reference defects (do NOT replicate)**: the calculations **hung** for long periods and the reading text was displayed as **raw HTML source** (`<!DOCTYPE html><style>…`). **Our build**: (1) every M-Sann calculation runs in the worker (§26.0) with a 10-s watchdog and a Burmese error card + retry; (2) readings are **structured data** (`{title, paragraphs[], items[]}`) rendered by components — never an HTML string; if rich text is unavoidable, pass it through an allow-list sanitizer (p, ul, li, b, i, h3, br) and test that `<script>`/`<style>` are stripped.

### §16.1 Tab "ဆန်းတွက်ရိုး" (traditional birth calculation)
Inputs [OBSERVED]: **ဇာတာရှင်အမည် (သိမ်းဆည်းရန်)** · **မွေးရက် · မွေးလ · မွေးနှစ်** · **မွေးနေ့ (နေ့နံ)** (7 weekday chips **တနင်္ဂနွေ, တနင်္လာ, အင်္ဂါ, ဗုဒ္ဓဟူး, ကြာသပတေး, သောကြာ, စနေ**) · **တွက်မည့်နှစ်** · button **"တွက်ချက်မည်"**.
**Output sections (in this order) [OBSERVED]:**
1. **"မဟာဘုတ် ၇ ဌာန"** — seven labelled digits in a grid: **အဓိပတိ · ရာဇ · သိုက် · ထွန်း · ဘင်္ဂ · မရဏ · ပုတိ** (digits 0–6, Burmese numerals), then the line **"သက်ရောက်: N"** (the digit that applies to the person). Observed example: အဓိပတိ ၆, ရာဇ ၀, သိုက် ၄, ထွန်း ၁, ဘင်္ဂ ၂, မရဏ ၅, ပုတိ ၃; သက်ရောက် ၆. Rule consistent with that example **[DESIGNED]**: with `r` = the "ကြွင်း" (remainder) digit, station digits = `(r + offset) mod 7`, offsets in station order **အဓိပတိ 0, ရာဇ 1, ထွန်း 2, ဘင်္ဂ 3, ပုတိ 4, သိုက် 5, မရဏ 6**; `r` derives from the Myanmar-era year and birth weekday (rule table in `msann.rules.json`, `verified:false`). Unit test: `r=6` ⇒ `{အဓိပတိ:6, ရာဇ:0, သိုက်:4, ထွန်း:1, ဘင်္ဂ:2, မရဏ:5, ပုတိ:3}`.
2. **"မဟာဘုတ် အကြွင်းအဟော"** — long reading for the remainder ("သင်ဟာ မူလမဟာဘုတ် N ကြွင်းဖွားတစ်ယောက်ဖြစ်ပါသည်" pattern) — **write 7 own texts** (one per remainder, 150–250 words each).
3. **"မူလဇာတာအဟော"**
4. **"ဂဏသုဒ္ဓိဝိမလဆန်း အဟော"**
5. **"သုံးတန်ပေါ်နိစ် ဟောကိန်း"**
6. **"လောကဓံ ၈ ပါး သက္ခတ်"** (8 worldly conditions for the target year)
7. **"အဌလဂ်ခွင် အဟော"** — a **3×3 grid of weekday planets** with caption **"{weekday}သားသမီးများ၏အဌလဂ်ခွင်"** (e.g. "တနင်္ဂနွေသားသမီးများ၏အဌလဂ်ခွင်"), then a reading.
Each section is a collapsible card; section texts own-written (`msann.my.json`). Print button "Chart Print" (premium, uses print.css).

### §16.2 Tab "အင်္ဂဝိဇ္ဇာ" [OBSERVED]
Inputs: weekday · **နာရီ 0–23** · **မိနစ် 0–59** → result **"အင်္ဂဝိဇ္ဇာ ၅ တိုင်စနစ်"**: a table with **5 columns (တိုင် ၁ … တိုင် ၅) × 7 rows** of digits **0–6**. The reference rows/columns are the classical angavijja grid; build the digit generator from `msann.rules.json` (`angavijja.pillars`: each pillar derived from weekday, hour and minute by the traditional remainders — **[DESIGNED]**, `verified:false`), and below the table show a short own-written reading per pillar.

### §16.3 Tab "ပြက္ခဒိန်" [OBSERVED]
Year picker + month picker → line **"မြန်မာသက္ကရာဇ်: ၁၃၈၈ ခုနှစ် · နတ်တော်လပိုင်း"**, a **month grid** with weekday headers (Burmese numerals, Sun–Sat), and the block **"{year} ခုနှစ် သင်္ကြန်ပြက္ခဒိန်"** listing **အကြိုနေ့ · အကျနေ့ · အကြတ်နေ့ · အတက်နေ့ · နှစ်ဆန်း ၁ ရက်** with dates. Cells show the Gregorian day plus Myanmar-day text and moon-phase marks (designed). Algorithm §26.15.

### §16.4 Tab "မဟာကာလကြီး" [OBSERVED]
Inputs: weekday · နာရီ · မိနစ် · **မေးခွန်းအမျိုးအစား** select with the 7 options **လာဘ်လာဘ / ငွေကြေး · အလုပ်အကိုင် / ရာထူး · အိမ်ထောင်ရေး / မေတ္တာရေး · ကျန်းမာရေး · ခရီးသွားလာရေး · ပညာရေး / စာမေးပွဲ · အမှုအခင်း / ပြိုင်ဆိုင်မှု**. Result: **"မဟာကာလကြီး ဇယားနှင့် အဟော"** — a table (the traditional 7-row grid), a footer line **"{weekday}(စတုတ္ထအခါ)"** (the observed pattern: weekday name + the "အခါ" ordinal of the chosen time slot) and a reading for the chosen question type. Rules `msann.rules.json: mahakala` (**[DESIGNED]**, `verified:false`).

### §16.5 Tab "သိမ်းထားသောဇာတာ (N)" and "Plans"
Saved list per §11.5 (cards: bold title = name or date; subline `D/M/YYYY · {weekday}`; click opens; **×** deletes), empty "သိမ်းထားသော ဇာတာမရှိသေးပါ။". Plan features (Premium) [OBSERVED]: မဟာဘုတ်တွက်ကိန်း/ဟောကိန်း · အင်္ဂဝိဇ္ဇာ ၅တိုင်စနစ် · ဂဏသုဒ္ဓိဝိမလဆန်း · သုံးတန်ပေါ်နိစ် · လောကဓံ ၈ ပါး · အဌလဂ်ခွင် · မြန်မာ/အင်္ဂလိပ်/သင်္ကြန်ပြက္ခဒိန် · မဟာကာလကြီး · Chart Print (full list in §24.2).
## §17 Vargas `#vargas` [OBSERVED]

### §17.1 Input screen
Title **"ဝဂ္ဂစက်များ (၂၀ မျိုး)"**; banner **"{{APP_NAME}} ဝဂ္ဂစနစ် · ဝဂ္ဂစက် ၂၀ မျိုး"** (the reference shows a teacher's name here: **placeholder only**); headline **"ဝဂ္ဂစက်များနှင့် ကံဇာတာဟောပြောနည်း"**; intro (D1 → D60, 20 vargas, Vimshopaka strength + readings; own words). Form: name · `DateTriple` · time · **"အယနံသ"** select **Lahiri (Vedic)** (default) / **KP New** / **KP Old** / **Raman** · **"မြို့ / တည်နေရာ"** `LocationButton` ("Yangon, Myanmar ▾") · Lat / Lon / TZ · button **"ဝဂ္ဂစက် ၂၀ မျိုး တွက်မည်"**.

### §17.2 Result frame [OBSERVED]
Parchment theme. Header row: **"ဇာတာရှင်"** (name) and the button **"ပြင်တွက်မည်"**. Sub-tabs: **ဇာတာခွင် · ဝဂ္ဂအဟော · ဝဂ္ဂအင်အား · တွက်နည်း**. A **chart-style select** (East Indian, North Indian, South Indian, Circular, Bengali) sits above the chart. **Chip/tab strip of 20**: `D1 ရာသီ · D2 ဟောရတ် · D3 တြင်း · D4 စတုသင်း · D5 ပဉ္စသင်း · D6 ဆဋ္ဌသင်း · D7 သတ္တသင်း · D8 အဋ္ဌသင်း · D9 နဝင်း · D10 ဒသသင်း · D11 ဧကာဒသသင်း · D12 ဒွါဒသင်း · D16 သောဠသင်း · D20 သုံဗိသသင်း · D24 စောဗိသသင်း · D27 သတ္တဗိသသင်း · D30 တိံသင်း · D40 သုန်စလီသသင်း · D45 ဗျည်းစာလီသသင်း · D60 ဆဋ္ဌိသင်း`.

### §17.3 Sub-tab "ဇာတာခွင်" [OBSERVED]
For the selected varga: (1) **chart**; (2) **planet table** **ဂြိုဟ် | ရာသီ | ဘာဝ | အံသာ | အိမ်အနေအထား** (dignity in that varga); (3) block **"တည်ဆောက်မှု"** (how the varga divides a sign — paginated card "C 1/2": page 1 တည်ဆောက်မှု, page 2 အရေအတွက် + စောင့်ရှောက်သော ဒေဝတာ); (4) **"ဟောလိုသော အကြောင်းအရာများ"** (topics the varga governs); (5) **"ဝဂ္ဂအဟော လျှို့ဝှက်ချက်"** (tip card).
**Correctness requirements (the reference has bugs — inconsistent positions and rows showing `00°00′`)**: table values are computed, never defaulted. Rules: `ရာသီ` = the varga sign (§26.16); `အံသာ` = the planet's **degree within the varga sign** = `((d mod w)/w)·30` where `w` is the varga part width (so always `0 ≤ x < 30`, never a placeholder); `ဘာဝ` = house counted from the **varga ascendant** (the varga sign of the lagna), `1…12`; `D1` rows must equal the main chart exactly; Rahu/Ketu 180° apart in every varga's *sign* only when the division is symmetric (do not assert for D30/D60). **Tests**: for the golden chart D1 rows equal §26.12; D9 rows equal §26.12 D9; no row has `အံသာ` exactly `00°00′` unless the longitude really lands on a part boundary (property test over 1000 random longitudes: `0 ≤ degInVarga < 30` and sign = formula).

### §17.4 Sub-tab "ဝဂ္ဂအဟော"
Readings per planet per varga (own text; template-driven, §13.3 style): sub-heading + paragraph, grouped by the varga's governed topics.

### §17.5 Sub-tab "ဝဂ္ဂအင်အား" [OBSERVED]
Title **"ဝဂ္ဂဇာတာအား — ဗင်သောပကအား ၂၀ မှတ်"** (Vimshopaka, 20 points). Table columns **ဂြိုဟ် | ရမှတ် | အားနှုန်း % | အဆင့်အတန်း | အကျိုးပေး**:
- `ရမှတ်` = score out of 20 (1 decimal); `အားနှုန်း %` = `score/20×100`;
- `အဆင့်အတန်း` = grade name; observed values include **အတိပူရ်နာ** (top) and **ဟီန** (lowest). Ladder **[DESIGNED]**: ≥ 80% **အတိပူရ်နာ** · 60–79 **ပူရ်နာ** · 40–59 **မဇ္ဈိမ** · < 40 **ဟီန**;
- `အကျိုးပေး` = **အားရှိ** (≥ 50%) / **အားနည်း** (< 50%), green/red chip.
The scheme used is selectable (Shadvarga/Saptavarga/Dashavarga/Shodashavarga; default Shodashavarga) with weights §26.13; show a bar per planet.

### §17.6 Sub-tab "တွက်နည်း" [OBSERVED]
Title **"ဝဂ္ဂစက် ၂၀ မျိုး တွက်နည်းအကျဉ်း ({{APP_NAME}} မူ)"** (the reference attributes it to a teacher: placeholder). A scrollable list of the 20 formulas (§26.16) in own words, each with a monospace formula line.

### §17.7 Performance
All 20 vargas computed in one worker task (< 50 ms); the UI renders the active chip first, others lazily. No spinner longer than 400 ms is acceptable; the reference's slowness is a defect.
## §18 Muhurat `#muhurat` [OBSERVED; premium-only module]

### §18.1 Entry and plan page [OBSERVED]
Opening `#muhurat` shows the **Plans card first** (title **"မုဟုတ္တ Premium"**) with three ticked features — **နေ့စဉ် ပဉ္စင်္ဂနှင့် ဂြိုဟ်အချိန်ဇယားများ · အခမ်းအနားအလိုက် နေ့ရက်နှင့် အချိန်ရွေးချယ်ခြင်း · နေ့စွဲနှင့် မြို့ရွေးချယ်ခြင်း** — and a primary button **"📅 မုဟုတ္တ အသုံးပြုရန်"** that opens the tool. Entitled users may skip straight to the tool (remember the choice). Build natively (the reference partly uses an iframe).

### §18.2 Tool header [OBSERVED]
**Dark-purple header card** (`--grad-muhurat`): **city dropdown "📍 Yangon, Myanmar ▾"** (opens the city picker modal — here the search placeholder is **"မြို့အမည် ရိုက်ထည့်ပါ…"**, rows Yangon, Mandalay, Naypyidaw, Taunggyi, Mawlamyine… with `UTC+6.5`), **date** field, **time** field. Buttons: **"📅 တွက်ချက်မည်"** · **"ယနေ့"** (set today/now) · **"အသုံးပြုနည်း"** (help **modal**, own text) · **"Plans"**.

### §18.3 The 22 tabs [OBSERVED order] (horizontally scrolling chips)
**9 views**: `အနှစ်ချုပ် · နေ့စဉ် ပဉ္စင်္ဂ · ဟိုရာ · ချိုဃဒိယာ · ဒိုဃဋီ · ရာဟုကာလ · ပဉ္စက · ဘဒြာ · လဂ်ဇယား`
**10 ceremonies**: `အိမ်ထောင်မင်္ဂလာ · အိမ်သစ်တက်မင်္ဂလာ · အမည်ပေးမင်္ဂလာ · ပညာစသင်မင်္ဂလာ · ကလေး အစာစကျွေးမင်္ဂလာ · နားထွင်းမင်္ဂလာ · ကလေး ပထမဆုံး ဆံပင်ရိတ်မင်္ဂလာ · ဥပနယနမင်္ဂလာ · ယာဉ်ဝယ်ယူမုဟုတ္တ · အိမ်ခြံမြေ ဝယ်ယူမုဟုတ္တ`
**3 specials**: `သဗ္ဗတ္ထသိဒ္ဓိယောဂ · အမရိတသိဒ္ဓိယောဂ · ခွဲမွေးချိန်း` (total 22).

### §18.4 Tab contents
- **အနှစ်ချုပ်** [OBSERVED]: stacked key/value `InfoCard`s (purple / brown / blue headers): **တိထိ** (number + name), **ပက္ခ**, **ကရဏ**, **ယောဂ**, **နေ့** (weekday), **လ ရာသီ / လဂ်** (Moon sign / lagna), **Amanta & Purnimanta month**, **နက္ခတ်** (number + pada), **sunrise / noon / sunset** (e.g. 06:19 / 11:55 / 17:31), **တာရာဗလ**, **စန္ဒြဗလ**, **ရာဟုကာလ · ယမဂဏ္ဍ · ဂုလိကကာလ** (ranges), plus a notes card. Tāra/Chandra bala need a birth star (select, default none → hint).
- **နေ့စဉ် ပဉ္စင်္ဂ**: the five limbs with end times.
- **ဟိုရာ** [OBSERVED]: **24 rows** (day 12 + night 12): ruling planet, `HH:MM–HH:MM`, quality chip; current row highlighted.
- **ချိုဃဒိယာ** [OBSERVED]: **16 rows** (8 day + 8 night) with Burmese names **လာဘ, အမရိတ, ကာလ, သုဘ, ရောဂ, ဥဒွေဂ, စလ** (= Labh, Amrit, Kaal, Shubh, Rog, Udveg, Chal) and a **✓ / ×** mark per row.
- **ဒိုဃဋီ** [OBSERVED]: **30 rows** (15 + 15) named + quality.
- **ရာဟုကာလ** [OBSERVED]: **7-day table** (each weekday's Rahu Kaal window) with today's row highlighted.
- **ပဉ္စက** [OBSERVED]: status line **"✓ ဤအချိန်တွင် ပဉ္စက မရှိပါ"** when none (else the Panchaka type + remaining time).
- **ဘဒြာ**: Bhadra windows for the day (status line like Panchaka).
- **လဂ်ဇယား** [OBSERVED]: **12 lagna rows** (rising sign, start–end, roughly 2-hour windows).
- **10 ceremony tabs** [OBSERVED behaviour]: evaluate the **selected date/time** and show a **result table** with rows **အဖြေ** (the verdict: **"✓ …"** when suitable, or **"△ ဤအချိန် မကိုက်ညီပါ — {reasons}"**), **အသေးစိတ်** (details), **နက္ခတ်/ပါဒ**, **တိထိ/နေ့**, **အဘိဇိတ်** (Abhijit window), **ရာဟုကာလ (ရှောင်)** (the Rahu window to avoid). Designed extra: a "အကောင်းဆုံး အချိန် ၅ ခု" list of upcoming good windows from the scoring in §26.11.
- **သဗ္ဗတ္ထသိဒ္ဓိယောဂ / အမရိတသိဒ္ဓိယောဂ** [OBSERVED]: line **"— ရွေးထားသောအချိန်တွင် မကျရောက်ပါ"** when the selected time does not match, otherwise the matching yoga's detail.
- **ခွဲမွေးချိန်း** [OBSERVED]: a Caesarean-timing **note** + a **warning** (own words: medical advice first, astrology never overrides doctors) and the button **"📅 ရွေးထားသော ချိန်းဆိုချိန်ကို ကြည့်ရန်"** that evaluates the selected appointment time (lagna, Moon, nakshatra, tithi, bad yogas).
States: loading "…တွက်ချက်နေပါသည်…" (worker); error card with retry. **Rules** §26.11.
## §19 Tarot `#tarot` [OBSERVED]
Iframe in the reference; build natively (or `/tarot-app/`). Header (purple card): **"တားရော့"** + **"Rider–Waite–Smith · ကတ် ၇၈ ချပ်"**.

### §19.1 Spreads [OBSERVED] (tabs)
1. **တစ်ကတ်ဟောစနစ်** — 1 card.
2. **၃ ကတ်ဟောစနစ်** — headings **"၁။ အတိတ်ကာလ"**, **"၂။ ပစ္စုပ္ပန်ကာလ"**, **"၃။ အနာဂတ်ကာလ"** (each followed by the card name).
3. **၁၂ ကတ်ဟောစနစ်** — **12 cards = a 12-month forecast** [OBSERVED]: picked cards appear **face-up in a 4-column grid with a blank slot for the next pick**; the reading lists **"လ 1 · {card} ({Burmese meaning})" … "လ 12 · …"** with **one paragraph per month**.
4. **သိလိုရာမေးစနစ်** — a **textarea (placeholder "သိချင်တဲ့အကြောင်း")** → shuffle → caption **"နောက်ထပ် 1 ကတ် ရွေးပါ။"** → the **deck is 78 buttons with `aria-label="ကတ် N ရွေးရန်"`** [OBSERVED] → result **"တားရော့အဟော"** showing **the question, the card image + name and 1 paragraph**; buttons **"ကတ်အသစ်ရွေးရန်"** and **"ဖတ်နည်းများ"**.
5. **တားရော့ယတြာ** — textarea **"ဇာတာရှင်၏ ပြဿနာ / အခက်အခဲကို ရေးပါ"**, button **"ယတြာနှင့် အဆောင်ကတ် ကြည့်မည်"** → result card **"အဆောင်တားရော့ကတ် — {card} ({meaning})"** (observed: "Star (မျှော်လင့်ချက်)") and the list **"ဆောင်ရွက်ရမည့် ယတြာ"**; button **"ပြဿနာအသစ်မေးရန်"** resets.
Other actions [OBSERVED]: **ဖတ်နည်းများ** (how-to sheet), **ပြန်မွှေမည်**, **ကတ်အသစ်ရွေးရန်**, **အဟောဖတ်ရန်**, **ပြန်စမ်းရန်**.

### §19.2 Flow (state machine) [OBSERVED]
`idle` → (question required for spreads 4 and 5) → **shuffling**: a fanned deck, caption **"ကတ်များ မွှေနေပါသည်…"** (two purple stacks with a gold emblem interleaving ≈ 2.2 s) → **picking**: **78-card circular wheel** (two concentric rings around a central emblem, slowly rotating, paused on touch), caption **"နောက်ထပ် {n} ကတ် ရွေးပါ။"** counting down; tapping lifts the card into a slot → **picked**: caption **"ကတ်ရွေးပြီးပါပြီ။"** + button **"အဟောဖတ်ရန်"** → **revealed**: the chosen cards **flip to the RWS face images** → **reading** view titled **"တားရော့အဟော"**; while generating, **"အဟော ရေးနေပါသည်…"**.
**Burmese card names** [OBSERVED pattern `{suit} {rank} ({English})`]: suits **ဓား** (Swords), **ခွက်** (Cups), **ရွှေဒင်္ဂါး** (Pentacles), wands = **တုတ်** **[DESIGNED]**; court ranks **လုလင်** (Page) … Knight/Queen/King own names **[DESIGNED]**; examples: "ဓား ၈ (Eight of Swords)", "ခွက် ၇", "ရွှေဒင်္ဂါး ၃", "ခွက် လုလင်"; major arcana "{Burmese name} ({English})".
Randomness: `crypto.getRandomValues` Fisher–Yates; reversed chance 35% (designed — the reference showed upright cards).

### §19.3 Reading layout [OBSERVED]
`တားရော့အဟော` → for each card a section (3-card: the "၁။ … ၂။ … ၃။ …" headings) with the card **image**, name and 2–3 paragraphs; then **"ဇာတာတစ်ခုလုံး၏ အနှစ်ချုပ်နှင့် အကြံပြုချက်"** (summary + advice); footer: **disclaimer + blessing** (own words).

### §19.4 AI readings with mandatory static fallback [OBSERVED backend failure]
The reference calls an AI backend and, when it answered **HTTP 503 `AI_UNAVAILABLE`**, silently showed a static text. Specify exactly:
- Endpoint: Supabase Edge Function `tarot-reading` (`POST {spread, question?, cards:[{id,reversed,position}], lang}`) which calls your AI provider (key only on the server) and returns `{source:'ai', sections:[{title,paragraphs[]}], summary:{paragraphs[]}}`.
- Client timeout **12 s**, **one retry** on network error, none on 4xx/503. On any failure → **static fallback** assembled from `tarot.json` (per-card `upright`/`reversed` text × position template `tarot-spreads.json`), `source:'static'`.
- The reading screen must **never show an error** for this; it may show a small chip **"စာမူတည်ဆောက်ပြီး အဟော"** (static) vs **"AI အဟော"**. Cache by `hash(spread,cards,question)` in `localStorage`.
- Static texts: 78 cards × (upright, reversed) × (love/career/general optional) — **write fresh** (60–90 words each, 156 base paragraphs) in `tarot.json`; the combination templates for spreads in `tarot-spreads.json`.
- Tests: mock the endpoint 503 → UI shows the static reading, no console error, `source==='static'`; mock 200 → renders AI sections; both paths pass the same structural validator (`sections.length === cards.length`, summary present).
- Privacy: question text is sent only to your function, not logged.

### §19.4b 12-card result data (`TarotSpreadResult`, §9.11)
Positions are **months** `m1…m12` with labels `"လ 1"…"လ 12"`; the static fallback builds each month paragraph from the card text + a month template; the AI endpoint returns `sections[{title:'လ N · …',paragraphs[1]}]`. The reference's 12-card AI call also returned 503 and fell back to static — same fallback rule as §19.4.

### §19.5 Data
`tarot.json`: 78 entries `{id,arcana,suit,rank,nameMy,nameEn,upright:{keywords,text},reversed:{keywords,text},image}`; images **own or public-domain RWS scans** (credit in `ASSETS.md`); the wheel uses lightweight card-back SVG; face images lazy-loaded and cached by the service worker.
## §20 Sarodaya `#sarodaya` [OBSERVED form; rules DESIGNED]
Iframe in the reference with plain beige controls; build natively with app tokens. Title **"သရောဒယ"** / **"နာမသရ ၈ ပါး တွက်ချက်ရန်"**.
**Reference defects (do NOT replicate)**: both selects rendered **empty** and calculating gave **no result**. **Our build**: selects are filled from `sarodaya.rules.json`, calculation runs and shows a result, with tests.

### §20.1 Form [OBSERVED labels]
- **Group "နာမည်အသံနှင့် အက္ခရာ"**: select **"အစဝဏ္ဏ၏ သရအသံ"** (the 8 vowel sounds — `sarodaya.rules.json: vowels[8]`, **[DESIGNED]** list: အ, အာ, ဣ, ဥ, ဧ, အဲ, ဩ, အံ — verify with Kxant's source) and select **"နာမည်၏ အစအက္ခရာ"** (consonants, options filtered by the chosen vowel sound where relevant).
- Input **"ဇီဝသရ အက္ခရာတန်ဖိုးများ"** with **placeholder "၂ ၂ ၃ ၃"** and a help line: *column numbers 1–5 for each syllable, separated by spaces*. 
- Collapsible **"ဇီဝသရ အက္ခရာဇယား"** (letter-value table) with the **observed example**: letters ဆ(၂) + ရ(၂) + ဒ(၃) + ဂ(၃) = ၁၀ (use only the letters in your own example text). 
- **Letter value rule [OBSERVED from the example]**: a consonant's value = its **column number (1–5) within its 5-letter group**: `က ခ ဂ ဃ င` · `စ ဆ ဇ ဈ ည` · `ဋ ဌ ဍ ဎ ဏ` · `တ ထ ဒ ဓ န` · `ပ ဖ ဗ ဘ မ` · `ယ ရ လ ဝ သ` (then `ဟ ဠ အ` = 1–3 **[DESIGNED]**). Verified by the example: ဆ=2 (စ-group 2nd), ရ=2, ဒ=3, ဂ=3 → sum 10. Unit test: values `[2,2,3,3]` sum 10 and `letterValue('ဆ')=2, ('ရ')=2, ('ဒ')=3, ('ဂ')=3`.
- **Group "မွေးဇာတာမှ လတည်နေရာ"**: select **ရာသီ** (12 signs), input **"အင်္သာ (°)"** (0–29), input **"လိတ္တာ (′)"** (0–59).
- Buttons **"နာမသရ တွက်မည်"** (primary) and **"စာအုပ်နမူနာ"** (fills the form with a sample).
- Result card **"နာမသရ ရလဒ်"** with empty state **"အချက်အလက်ထည့်ပြီး တွက်ချက်ပါ။"**. Footer **"ကိုးကားချက် · သရောဒယဗေဒင်ပညာ စာမျက်နှာ ၉၃–၁၀၇"** (cite your own source if different).

### §20.2 Result (DESIGNED, data-driven)
`calcSarodaya({vowelId, letterValues[], sign, deg, min})` → the **8 name-vowel (နာမသရ ၈ ပါး)** values: for each of the 8 vowels: value, relation to the Moon's position (match/neutral/clash, from the Moon's sign+degree mapped onto the 8-fold sarodaya cycle), a total verdict **ညီ / မညီ** and 2–3 own-written lines. Rules in `sarodaya.rules.json` (`verified:false`). Acceptance: the 8 cards always render; changing any input changes at least one value; **no empty selects**.
## §21 Books `#books` and the PDF reader [OBSERVED]
Header sub-title "ဗေဒင်စာအုပ်များ"; page title **"{{APP_NAME}} ဗေဒင်စာအုပ်များ"**. **Search** input placeholder **"စာအုပ်အမည်ရှာရန်"** (🔍) and chips **အားလုံး · KP · သင်တန်းမူ · အခြားကျမ်းများ**. The reference lists **20+ books**.
- **Card** [OBSERVED]: lazy **cover thumbnail** → **title** → description → meta **"PDF • {pages} pages • {size} MB • မြန်မာ"** → **price** (**4,500 / 8,000 / 18,000 ကျပ်** or **အခမဲ့**) → buttons **"ဖတ်မည်"** and **"Download"**. Build your own catalogue (`books.json`; ship 3 sample PDFs + covers).
- **Access rules** [DESIGNED]: free = open; paid = first `previewPages` then a purchase wall; full read/download need ownership (`purchase_book` RPC, signed 10-minute URL).
- **Reader** [OBSERVED]: full-screen dialog; loading line (~15 s in the reference — yours must show progress and render the first page within 1.5 s by range-requesting the PDF); header **title + × "ပိတ်ရန်"**; toolbar **"ရှေ့စာမျက်နှာ" · "1 / 17" · "နောက်စာမျက်နှာ"**; the page is a **PDF.js canvas** in a scroll pane (fit-width, DPR-aware, current ±1 pages). Keyboard ←/→, swipe, pinch (designed); last page remembered per book. PDF.js runs in its own worker (`pdf.worker`).
## §22 Courses `#courses` [OBSERVED]
Header sub-title "သင်တန်း"; tabs **မြန်မာ့ရိုးရာ · KP နက္ခတ်**; headline for the first tab **"မြန်မာ့ရိုးရာဗေဒင်ပညာသင်တန်းများ"**; list loaded from the server with loading/empty states.
- **Numbered cards** `01 …` with a **Level** subtitle, **›**, outline colour by group (violet/blue/orange).
- **Tap → modal** [OBSERVED] with description, price/fee, prerequisite note and the external button **"သင်တန်းတက်မယ် ↗"** (link from `courses.json`, e.g. your `{{TELEGRAM_CHANNEL_URL}}` or booking form).
- **KP tab — 4 courses with prices [OBSERVED seed values; put in `courses.json`, adjust freely]**: 01 **အခြေခံနက္ခတ်ဗေဒင်** 70,000 ကျပ် · 02 **မူလဇာတာဟောပြောနည်း** 100,000 · 03 **ဟူးရားဇာတာဟောပြောနည်း** 100,000 · 04 **မုဟုတ္တအခါပေးနည်း** 100,000.
- **မြန်မာ့ရိုးရာ tab — 8 levels [OBSERVED]**: **မဟာဘုတ်** (L1–L3), **အင်္ဂဝိဇ္ဇာ** (L4–L5), **ဂဏသုဒ္ဓိဝိမလဆန်း** (L6–L8); **Level 1 fee 10,000 ကျပ် including the Ebook**; later levels have a **prerequisite rule** (each level requires the previous one); note line **"📘 သင်တန်းမူစာအုပ် Ebook File ပါဝင်သည်။"**.
- Descriptions are own text; do not reuse the reference's wording or teacher names.
## §23 Notifications `#notifications` [OBSERVED]
- Header sub-title "အသိပေးချက်များ"; a **"↻ ပြန်ဖတ်ရန်"** button (refetch).
- **Signed out**: a white rounded card **"အသိပေးချက်များ ကြည့်ရန် Account ဝင်ပါ။"** + "ဝင်ရန်" button.
- **Signed in**: loading line then a list of **cards: title (bold), body, timestamp** (relative: "၅ မိနစ်အကြာ"; absolute on long-press), unread = indigo dot; tap marks read.
- **Admin posts** [OBSERVED on Home/Notifications]: each card = title, body, date-time; examples of topics: plan purchase now by direct payment (no key), free trial announcement, welcome to a new major version, remedy (ယတြာ) tips. Write your own seed posts.
- **Types seen** [OBSERVED]: trial granted (e.g. **"{{APP_NAME}} {N} ရက် Trial ဖွင့်ပြီးပါပြီ"**, window shown in Burmese numerals), announcements, version updates, **remedy (ယတြာ) posts**. Table `notifications(id,user_id|null,type,title,body,created_at)`; `user_id null` = broadcast; `notification_reads(user_id,notification_id)`.
- Bell badge = unread count.

## §24 Plans, wallet, top-up, trial, keys

### §24.1 `#plans` frame [OBSERVED]
Header sub-title **"အစီအစဉ်များနှင့် ငွေဖြည့်ရန်"** with a wallet chip **"MMK 0"** at the right. Two rows at the top (each a full-width card with ›): **"💳 ငွေဖြည့်ရန် ›"** (opens top-up modal) and **"🎁 {N} နာရီအစမ်းသုံးရယူရန် ›"** (trial, §24.4; {N} = `TRIAL_HOURS`; for N ≥ 24 label uses days "၃ ရက်"). Then a **plan-tab strip**: **KP နက္ခတ် · တြိစက္က · မြန်မာ့ရိုးရာ · ဂဏန်းဗေဒင် · မုဟုတ္တ · တားရော့**. Each tab shows its `PlanCard`s. **Prices [OBSERVED]**: the only visible price in the reference is the free Trisakka card **"၀ ကျပ် / တစ်လ"**; every paid card shows **only the "ဝယ်ယူမည်" button** (prices are applied server-side). Our build keeps the same card but may show `{price} ကျပ် / တစ်လ` from `plans.json` (`priceMmk` per plan/duration; **[PENDING OBSERVATION]** real prices). An **active-trial note** line appears on Plans while a trial entitlement is active (e.g. "အစမ်းသုံးခွင့် အသက်ဝင်နေပါသည်"; no countdown). **"Key ထည့်ရန်"** (legacy licence key) remains on the KP screen sub-nav.

### §24.2 Plan feature matrix [OBSERVED]
Legend ✓ included, ✗ crossed out.
**KP နက္ခတ်** — *Standard* (Run 4 wording: chart/horary calc, Chart Design, planet/house tables, Vimshottari, significators, aspects, KP Lagna, natal & horary readings, house rotation, transit): ✓ မူလဇာတာ/ဟူးရားဇာတာတွက်ကိန်းများ · ✓ Chart Design · ✓ ဂြိုဟ်/ဘာဝ ဇယားများ (ရာသီ၊ နက္ခတ်၊ ဘုတ္တိ၊ ဝိဘုတ္တိ) · ✓ ဝိသောတ္ထရီဒသာ (ထူလ၊ ဘုတ္တိ၊ အန္တရ၊ သုခုမ) · ✓ စိုးမိုးဂြိုဟ်များ · ✓ အကျိုးဆောင်များ · ✓ ဂြိုဟ်မြင်များ · ✓ ကံလဂ် တည်နေရာနှင့် အချက်အလက်များ · ✓ မူလဇာတာအဟောများ · ✓ ဟူးရားဇာတာအဟောများ · ✓ ဘာဝလှည့်စနစ် · ✓ ဂြိုဟ်သွား (transit) · ✗ ကံလဂ်အဟော · ✗ အချိန်ရှာစနစ် · ✗ မွေးချိန်မှန်ရှာဖွေခြင်း · ✗ Ebook File ထုတ်ခြင်း. *Premium*: everything ✓, plus **"KP စနစ်အတွင်း အချက်အလက်အားလုံး"**.
**တြိစက္က** — *Free* (shows badge **"✓ လက်ရှိအသုံးပြုနေသော Plan"**): ✓ ရာသီ၊ ဘာဝ၊ နဝင်းစက် · ✓ ကောဇာဇာတာ · ✓ စာညှင်း · ✓ Chart Design · ✓ ဂြိုဟ်တို့ရာသီဂုဏ်အဆင့် · ✓ ဇာတာအချက်အလက်အသေးစိတ်နှင့် ဒသာ/ဂြိုဟ်မြင်ဂြိုဟ်ယှဉ်များ · ✓ ဂြဟဗလအသေးစိတ်တွက်ကိန်း · ✓ ဘာဝဗလအသေးစိတ်တွက်ကိန်း. *Paid* adds: ဝဂ္ဂစက်များ · ဂြဟဗလ/ဘာဝဗလအသေးစိတ်အဟော · မူလဇာတာဟောစာတမ်းများ · ယုဂ်… (cut off) → **[PENDING OBSERVATION]**.
**မြန်မာ့ရိုးရာ** — *Premium*: မဟာဘုတ်တွက်ကိန်း/ဟောကိန်း · အင်္ဂဝိဇ္ဇာ ၅တိုင်စနစ် · အင်္ဂဝိဇ္ဇာပညာရပ်ဆိုင်ရာများ · ဂဏသုဒ္ဓိဝိမလဆန်းပညာ · သုံးတန်ပေါ်နိစ်ဟောကိန်းများ · လောကဓံ ၈ ပါးသက္ခတ်ဟောစာတမ်းအသေးစိတ် · အသေးစိတ်အဌလဂ်ခွင် · မြန်မာ/အင်္ဂလိပ်/သင်္ကြန်ပြက္ခဒိန် · မဟာကာလကြီးတွက်ကိန်းဟောကိန်းများ · Chart Print.
**ဂဏန်းဗေဒင်** — *Premium*: ဂဏန်းဇာတာခွင် · အမည်ဇာတာခွင် · အုပ်စိုးကိန်းနှင့်မွေးရက်ကိန်းအဟော · ဂဏန်းဇာတာဟောစာတမ်း · အလွှာ ၃ လွှာဟောစာတမ်း · ကိုယ်ရည်ကိုယ်သွေးမြှားတံများ · ၉ နှစ်တာပြောင်းလဲမှုစက်ဝန်း · လအလိုက်/နှစ်အလိုက်ဟောစာတမ်းများ · ပိရမစ်အထွတ်အထိပ်နှစ်များ. Pay-per-use alternative: **500 ကျပ်/calculation**.
**မုဟုတ္တ** — *Premium*: နေ့စဉ် ပဉ္စင်္ဂနှင့် ဂြိုဟ်အချိန်ဇယားများ · အခမ်းအနားအလိုက် နေ့ရက်နှင့် အချိန်ရွေးချယ်ခြင်း · နေ့စွဲနှင့် မြို့ရွေးချယ်ခြင်း.
**တားရော့** — *Premium*: တစ်ကတ်၊ သုံးကတ်နှင့် ဆယ့်နှစ်ကတ် အဟောများ · သိလိုရာမေးခွန်းအတွက် တစ်ကတ်အဟော · တားရော့ယတြာနှင့် အဆောင်ကတ်အဟော.
Ship **all of this as `plans.json`** (feature ids + Burmese labels + `included` flags per plan) so copy edits never touch code. Feature ids used by gating: `kp.tables kp.dasha kp.ruling kp.sig kp.aspects kp.fortune kp.readings kp.transit kp.fortuneReading kp.finder kp.rectification kp.ebook tri.vargas tri.strengthReading tri.reports msann.* num.* muh.* tarot.*`.

### §24.3 Top-up modal [OBSERVED] and wallet
Opened from the Plans row or Home nav. Modal title **"ငွေပမာဏရိုက်ထည့်ရန်"**, field **"ငွေပမာဏ (ကျပ်)"** with placeholder **10000** (numeric keypad), button **"ဝယ်ယူမည်"** (loading state). Preset chips (designed): 5,000 · 10,000 · 20,000 · 50,000. Minimum 1,000 (config). **[OBSERVED]** the modal shows **no payment-method list** (the reference is wallet-based: pressing "ဝယ်ယူမည်" proceeds directly). On submit: RPC creates `topups(id,user_id,amount,status='pending',ref)` and (**[DESIGNED]**, because payment channels are operator-specific) shows a **payment instruction card**: a **QR code** (`qrcode` library) + the reference code + "ငွေလွှဲပြီးပါက Screenshot ပို့ပါ" with `{{SUPPORT_CONTACT}}`; an **admin/webhook** marks the top-up `paid` and credits `wallets.balance_mmk` through `credit_wallet`. The header chip updates via Supabase Realtime. **Never** credit from the client.

### §24.4 Trial (N-hour, configurable) [OBSERVED flow; N configurable — reference = 72 h]
Config: `TRIAL_HOURS` (default **72**) in `brand.js`/server env; **every label derives from it** (`trialLabel(h)` → "၁ နာရီ" / "၃ ရက်"). Flow:
1. Signed-in user taps **"🎁 {label}အစမ်းသုံးရယူရန် ›"**. (Signed-out → login first.)
2. App calls RPC `start_trial_checkout()` → returns `token` (uuid, 15-min TTL, one open token per user) and opens **`https://t.me/{{TELEGRAM_BOT_USERNAME}}?start=checkout_{token}`** [OBSERVED link shape; own bot].
3. A dialog explains: **"Telegram Bot တွင် Start နှိပ်၍ {label}အစမ်းသုံးခွင့်ကို အတည်ပြုပါ။ ဖုန်းတစ်လုံးလျှင် တစ်ကြိမ်သာ ရယူနိုင်ပါသည်။"**
4. The **bot** (a Supabase Edge Function webhook, `telegram-webhook.ts`) receives `/start checkout_<token>`, asks Telegram for the **verified phone number** (contact-share keyboard) **[DESIGNED — the reference infers "one per phone" from the bot]**, computes `phone_hash = sha256(salt || e164)`, and calls `grant_trial(token, phone_hash)` (SECURITY DEFINER; fails if `phone_hash` already used). It replies **"{label} Trial ရယူပြီးပါပြီ။ {{APP_NAME}} ကို ပြန်ဖွင့်ပါ။"**
5. DB inserts `entitlements(module:'*', plan:'premium', source:'trial', expires_at = now()+TRIAL_HOURS h)` and a notification **"{{APP_NAME}} {label} Trial ဖွင့်ပြီးပါပြီ"**; the app (Realtime or on focus) refreshes entitlements.
6. **No countdown UI** [OBSERVED]. While active, module pages show the green **"✓ … Premium အသုံးပြုနေပါသည် (အကန့်အသတ်မရှိ)"** line and Plans shows **"✓ လက်ရှိအသုံးပြုနေသော Plan"**. After expiry everything silently reverts.
Anti-abuse: one trial per `phone_hash` and per `user_id`; token single-use; rate-limit webhook; never trust a client-supplied phone.

### §24.5 Paywall behaviour
Gated feature → `Paywall` strip (module-specific) with **"Plans ›"**; a gated *screen* → locked card with "🔒". Entitlements are read from `entitlements` (module-specific premium **or** module '*' trial/premium, not expired). Honest limitation: since the engine runs in the browser, gating is a UX/business gate, not DRM — document in `DECISIONS.md` and keep paid **content** (long readings, books) server-delivered.

### §24.6 Redeem key `#key` — optional feature [OBSERVED screen; feature-flagged]
Legacy licence keys still exist in the reference. **Ours is an optional redeem-code feature**: flag `features.redeemKeys` (default **on**; when off, hide the "Key ထည့်ရန်" sub-nav item and the route). Screen (`KeyRedeemCard`) [OBSERVED]:
- Card title **"🔑 KP Standard / Premium Key"** (our module-generic form: "🔑 {Module} Plan Key").
- Explanatory text: enter the plan key you purchased; **the key is tied to your account email** (own wording).
- Input placeholder **`{{KEY_PREFIX}}-STANDARD-KP-…`** (the reference prefix is its brand: use a placeholder), button **"✓ Key ဖြည့်မည်"**.
- Success banner with a crown icon **"✓ KP Plan ကို ဤအကောင့်တွင် အသုံးပြုနိုင်ပါပြီ။"** (module name substituted) and the link **"💎 Plans များကြည့်ရန်"** → `#plans`.
- Errors (own text): invalid key, already used, bound to another email, not signed in (→ login).
Backend: `redeem_key(p_code text)` SECURITY DEFINER: look up `sha256(code)` in `access_keys`, require `used_at is null` and (`bound_email is null or bound_email = auth.email()`), insert the entitlement (`source='key'`, `expires_at = now()+days` or null for lifetime), mark used, add a notification. Table: `access_keys(code_hash text primary key, module text, plan text, days int, bound_email text, used_by uuid, used_at timestamptz)` (§28). Admin generates keys offline with a script `scripts/make-keys.mjs` (prints codes once, stores only hashes).

## §25 Profile and auth `#profile` [OBSERVED]
**Signed-out**: header sub-title "ပရိုဖိုင်"; hero text **"သင့်ရဲ့ ဗေဒင်အဖော်"**, **"ဗားရှင်း {{APP_VERSION}}"**, section **"Account ဝင်ရန်"**; card **"{{APP_NAME}} Account သို့ ဝင်ရောက်ပါ"** with **အီးမေးလ်** and **စကားဝှက်** (eye toggle) fields, link **"Password မေ့နေပါသလား?"** (→ `resetPasswordForEmail`), primary **"ဝင်မည်"**, divider **"သို့မဟုတ်"**, two buttons **Apple** and **Google** (Supabase OAuth; if not configured hide them), link **"Account အသစ်ဖန်တီးမည်"**, and a footnote that the same account works on the Android/iOS apps (own wording).
**Sign-up** [OBSERVED]: **only two fields** — **အီးမေးလ်** (placeholder "အီးမေးလ်လိပ်စာ") and **စကားဝှက်** (placeholder **"အနည်းဆုံး ၆ လုံး"**, min 6); button **"Account ဖန်တီးမည်"** → loading **"ခဏစောင့်ပါ…"** (~10 s in the reference); **no email verification** (turn "Confirm email" off in Supabase); display name defaults to the **email prefix**.
**Signed-in** [OBSERVED]: header **"ပရိုဖိုင်"**; avatar (initial) with camera badge; name; **"📷 ပုံရွေးမည် / ပြောင်းမည်"** (upload to Storage `avatars/{uid}`, ≤ 512 KB after client resize); editable **အမည်**; read-only **Email**; **"✓ Profile သိမ်းမည်"**; block **"🔒 Password လုံခြုံရေး"** (current password never shown) with **"Password အသစ်"**, **"Password အသစ် ထပ်မံထည့်ရန်"**, **"🔑 Password ပြောင်းမည်"**; **"Account မှထွက်မည်"**; destructive **"Account ကို အပြီးဖျက်မည်"** (typed confirmation "DELETE" → RPC `delete_my_account()` removes user + data); footer **"{{APP_NAME}} · Version {{APP_VERSION}}"**. Extra (own): About section with **Source code** link (AGPL), Licences, Telegram channel link, Install-app prompt, **Settings** (language, chart style/theme, default ayanamsa, node type, year length, Burmese digits) — **[PENDING OBSERVATION]**: the reference's settings/themes UI (app theme) was not captured; build as designed.


---

# PART III — ENGINE SPECIFICATIONS (pure functions in `src/engine/`)

All formulas below were implemented independently and the **reference values were produced with `@swisseph/browser` 1.6.0 (Swiss Ephemeris 2.10.03, Moshier)** in Node; they match the numbers visible on the reference app. If your result differs in the 4th decimal, your inputs (timezone, time scale or node type) are wrong.

## §26.0 Workers and asynchronous calculation (applies to EVERY heavy computation)

The reference **hangs** on several calculations (M-Sann results, Trisakka vargas and yoga tabs took > 60 s) and shows 15–25 s spinners for KP charts. **Our build must never block the main thread and must finish typical calculations in < 1.5 s.**
- **One module worker** `src/engine/worker.js` (+ optional second worker for PDF.js which has its own). Message protocol: request `{id, type, payload}` → progress `{id, type:'progress', done, total}` (optional) → result `{id, type:'result', data}` or `{id, type:'error', code, message}`. Types: `kp.chart`, `kp.transit`, `kp.finder`, `kp.horary`, `tri.chart`, `tri.vargas`, `tri.yogas`, `tri.shadbala`, `vargas.all`, `msann.sann`, `msann.angavijja`, `msann.calendar`, `msann.mahakala`, `muhurta.day`, `muhurta.ceremony`, `numerology`, `sarodaya`.
- **`src/core/engine-client.js`**: `run(type,payload,{timeoutMs=10000, signal})` → Promise; request ids; **AbortSignal cancellation** (screen unmount cancels, the worker checks a `cancelled` set between chunks); **watchdog** (on timeout terminate and re-create the worker, reject with `ENGINE_TIMEOUT`); **one retry** on worker crash; **result cache** (LRU 50, key = type + canonical JSON of payload); WASM initialised once and shared.
- **Chunking**: long loops (finder scans, muhurta windows, yogas over 30 predicates, 20 vargas × 9 planets) yield with `await scheduler.yield()`/`setTimeout(0)` every ~8 ms and post progress; the UI renders partial results (e.g. varga cards one by one).
- **UI contract**: any call longer than 150 ms shows `Spinner`; > 10 s shows the error card "တွက်ချက်မှု အချိန်ကြာလွန်းနေပါသည်" + "ပြန်ကြိုးစားမည်"; **never** an infinite spinner.
- **Tests**: a fake slow task proves the main thread stays responsive (`performance.now()` ticks every ≤ 50 ms while a 2-s task runs), cancellation stops work, and timeout rejects within `timeoutMs + 200 ms`.

## §26.1 Ephemeris wrapper (`ephemeris.js`, `worker.js`, `time.js`)

```js
// ephemeris.js — the ONLY file that imports @swisseph/browser
export async function initEphemeris()            // loads WASM once; returns the instance
export function julianDayUT({y,m,d,hh,mm,ss,tz}) // local civil time → UT Julian day
export function ayanamsaDeg(jdUT, id)            // id: 'lahiri'|'raman'|'kp-new'|'kp-old'
export function tropicalPlanet(jdUT, planetId)   // {lon,lat,speed}
export function placidusHouses(jdUT, lat, lon)   // {cusps[1..12] tropical, asc, mc}
```
- **Local → UT**: `utHours = hh + mm/60 + ss/3600 − tz`; pass to `julianDay(y,m,d,utHours)` (the library handles day roll-over for negative/over-24 hours — still normalise yourself and unit-test `2000-01-01 00:30 tz 6.5` → previous UT day).
- **Planet ids** in Swiss Ephemeris: Sun 0, Moon 1, Mercury 2, Venus 3, Mars 4, Jupiter 5, Saturn 6, **mean node 10**, true node 11. **Ketu = Rahu + 180°**. Output order everywhere: `Su Mo Ma Me Ju Ve Sa Ra Ke`.
- **Sidereal = tropical − ayanamsa** (compute tropical positions and subtract `ayanamsaDeg`; do **not** also enable the library's sidereal flag, to avoid double correction). Normalise to [0,360).
- **Ayanamsa ids** (`setSiderealMode`): `lahiri`=1, `raman`=3, **`kp-new`=5 (Swiss "Krishnamurti")**, **`kp-old`=45 (Swiss "Krishnamurti_VP291") as the stand-in for the "KP Old" option** — **[DESIGNED]** (the reference's exact KP-Old definition is unknown; document in `DECISIONS.md`). Always call `setSiderealMode(id)` immediately before `getAyanamsa` (global state).
- **Houses**: `calculateHouses(jd, lat, lon, 'P')` (Placidus) returns `cusps[0]=0` and `cusps[1..12]` — **use `cusps.slice(1)`**. Subtract the ayanamsa from each cusp, asc, mc.
- **Polar fallback**: if `|lat| > 66°` Placidus fails → fall back to **Porphyry** (`'O'`) and show a banner.
- **Worker**: `worker.js` initialises once, receives `{type:'chart',input}` and posts back `ChartResult`; the main thread has a 20-s watchdog.
- **Node/test environment**: the WASM is fetched by URL. In Node tests monkey-patch `globalThis.fetch` to serve `file:` URLs from disk (pattern: if `String(url).startsWith('file:')` return `new Response(fs.readFileSync(new URL(url)),{headers:{'content-type':'application/wasm'}})`) — put it in `tests/helpers/swe-node.mjs`.
- **Rahu type**: setting `node:'mean'|'true'`, default **mean**.

**Verified reference ayanamsa values** for `2000-01-01 10:00:00` at Yangon (tz +6.5 → UT 03:30, JD 2451544.6458333):

| id | value (°) |
|---|---|
| lahiri | **23.857079** |
| raman | **22.410777** |
| kp-new | **23.760226** (UI shows "23.7602°") |
| kp-old (VP291) | 23.780351 |
Also: at J2000.0 noon UT (JD 2451545.0): lahiri 23.857092, kp-new 23.760240. **Second date (matches the reference's horary header on 2 Dec 2026, ~23:50 MMT = 17:18 UT)**: **kp-new 24.1363**, lahiri 24.2331, raman 22.7868, kp-old (VP291) 24.1564. Tolerance in tests: `1e-5` for exact moments, `1e-3` for the 2026 check.

## §26.2 KP sub-lord tables (`kp-tables.js`) — exact integer arithmetic

- Nakshatra = 13°20′ = 48000″; 27 nakshatras; star lord cycles `Ke Ve Su Mo Ma Ra Ju Sa Me` starting at Ashwini.
- Vimshottari years `Ke7 Ve20 Su6 Mo10 Ma7 Ra18 Ju16 Sa19 Me17` = 120.
- **Sub** of star S: nine sub-lords in Vimshottari order **starting from the star lord itself**, each spanning `48000″ × years/120 = 400″ × years`.
- **Sub-sub** inside a sub (lord s of star S): nine sub-sub lords in order **starting from s**, each spanning `sub-width × years/120`.
- Use **integer units of 1/3 arc-second** so every boundary is an integer: nakshatra = 144000 u, sign = 324000 u (30° = 108000″ ×3), sub = `1200×years` u, sub-sub = `10×years_sub×years_ss` u (i.e. `(10/3)·y·y′ arcsec ×3`).
- **Sign split**: a row that crosses a 30° boundary is **split in two at the boundary** (KP convention: a sub never spans two signs). Result: **249 sub rows** (243 + 6 splits) and **2193 sub-sub rows**. 
```js
export function buildTables(){            // → {subs:[{a,b,star,sub,nak}], subsubs:[{a,b,star,sub,ss}]}
  const U=3, NK=48000*U, SIGN=108000*U;   // units
  /* generate rows for n=0..26; split at multiples of SIGN; assert last end == 360*3600*U */
}
export function lordsAt(lonDeg){          // binary search
  // → { sign:'Ju', star:'Ve', sub:'Mo', subSub:'Mo', nakshatra:20, subNo:178, subSubNo:… }
}
```
**Sign lords**: `Ar Ma, Ta Ve, Ge Me, Cn Mo, Le Su, Vi Me, Li Ve, Sc Ma, Sg Ju, Cp Sa, Aq Sa, Pi Ju`.
**Boundary rule**: `a ≤ x < b` (a point exactly at a boundary belongs to the **next** row; 360° wraps to 0).

**Verified table facts (unit tests)**:
- `subs.length===249`, `subsubs.length===2193`; rows contiguous (`row[i].b===row[i+1].a`), first `a=0`, last `b=360°`.
- Row 1 = Ke star / Ke sub, `0°00′00″ → 0°46′40″`; row 2 = Ke/Ve `→ 3°00′00″`; row 3 Ke/Su `→ 3°40′00″`; row 4 Ke/Mo `→ 4°46′40″`; row 9 Ke/Me `→ 13°20′00″`.
- Row 10 = Ve/Ve `13°20′00″ → 15°33′20″`; row 18 = Ve/Ke ends `26°40′00″`.
- **Split rows**: rows 22 and 23 are both Su-star/Ra-sub (`29°13′20″ → 30°00′00″` and `30°00′00″ → 31°13′20″`). The other split pairs are **(62,63) Mo-sub, (105,106) Ra-sub, (145,146) Mo-sub, (188,189) Ra-sub, (228,229) Mo-sub**.
- Last row 249 = **Me star / Sa sub**, ends at 360°.
- Lookup: `195.2963°` → sub-row **135** (star Ra, sub Ve, sub-sub Ve); `256.2477°` → row **178** (star Ve, sub Mo, sub-sub Mo); `310.0202°` (lagna) → row **214** (star Ra, sub Ju); `249.0688°` → row 173 (star Ke, sub Ju, sub-sub Ra, sub-sub row 1525).

## §26.3 Chart pipeline (`kp-chart.js`) and Vimshottari dasha (`kp-dasha.js`)

`computeChart(input) → ChartResult` (shape §9.2):
1. `jd = julianDayUT(input)`; `ay = ayanamsaDeg(jd,input.ayanamsa)`.
2. Planets: tropical → minus `ay`; `retro = speed<0`; `degInSign = lon % 30`; `signIdx`.
3. Houses: Placidus cusps minus `ay`; `asc = cusp1`; `mc = cusp10`.
4. `house(planet)` = the house whose arc `[cusp_i, cusp_{i+1})` (wrapping at 360) contains the longitude.
5. `owns(planet)` = list of house numbers whose **cusp sign** is ruled by the planet (sign lords table); Rahu/Ketu `[]`.
6. `lords` via `lordsAt(lon)`; same for each cusp and the Part of Fortune.
7. Attach `header` strings only in the UI layer (engine returns ids). 

**Dasha**:
- Moon nakshatra index `n=floor(moonLon/(40/3))`; lord = `ORDER[n%9]`; `fraction = (moonLon − n·40/3)/(40/3)`; **balance = (1 − fraction) × years(lord)** years.
- Golden: Moon 195.2963° → nakshatra **15 (Swati)**, lord **Rahu**, fraction 0.6475, **balance 6.350 years = "6 နှစ် 4 လ"** (months = floor(frac×12) → 4; days ≈ 10).
- Dasha year length = **365.25 days** (setting `yearLen: 360 | 365.25`, default 365.25). Maha order starts with the birth lord (balance only), then continues in Vimshottari order to cover 120 years.
- Bhukti length = `mahaLen × bhuktiYears/120`, starting from the **maha lord**; antara = `bhuktiLen × y/120` starting from the bhukti lord; sookshma likewise.
- For the **first (partial) maha**, the sub-periods are those of the *virtual full* maha that began `years(lord) − balance` years before birth (so bhukti boundaries before birth are skipped, the current-at-birth bhukti is truncated).
- `currentAt(dateMs)` returns the 4 nested periods.
- Golden maha list for the reference chart (UT date, 365.25-day years): **Ra 2000-01-01→2006-05-08 (6.35 y balance), Ju →2022-05-08, Sa →2041-05-08, Me →2058-05-08, Ke →2065-05-08, Ve →2085-05-08, Su →2091-05-08, Mo →2101-05-09, Ma →2108-05-08**. At **2026-12-02** the running periods are **Sa / Me / Ra / Ra** — bhukti Me `2025-05-11→2028-01-19`, antara Ra `2026-11-11→2027-04-07`, sookshma Ra `2026-11-11→2026-12-03`.

## §26.4 Houses, occupancy and four-step significators (`kp-significators.js`)

Definitions (KP):
- **Planet's significations (4-step, "planet significator")**, in this exact order [verified against the golden fixture]:
  - **L1** = houses **occupied by the planet's star lord**.
  - **L2** = houses **occupied by the planet itself**.
  - **L3** = houses **owned by the planet's star lord**.
  - **L4** = houses **owned by the planet itself**.
- **House's significators (by house)**:
  - **L1** = planets **in the star of any occupant** of the house.
  - **L2** = planets **occupying** the house.
  - **L3** = planets **in the star of the house's sign lord** (cusp-sign lord).
  - **L4** = the house's **sign lord**.
- Rahu/Ketu own no house; their agent rule below gives them the signification of their sign-lord and conjunctions.
- Dedupe within a level; the **strongest** level of a planet is the lowest L it appears in; for the planet table `ကိုယ်စားလှယ်ဂြိုဟ်` (agent) = planets conjunct (same sign) or in aspect whose own results the node would deliver (for Ra/Ke: sign lord of the node's sign + planets conjunct in the same sign; for others: the planet's own star lord if it is a node).
- **Golden (four-step) planet table** (houses): Su L1[9] L2[11] L3[4,9] L4[7]; Mo [6][8][ ][6]; Ma [12][12][3,10][3,10]; Me [12][10][ ][5,8]; Ju [12][2][ ][2,11]; Ve [2][9][1,12][4,9]; Sa [9][2][4,9][1,12]; Ra [2][6][1,12][ ]; Ke [8][12][6][ ].
- **Golden house table** (planets): H1 L1[ ] L2[ ] L3[Ve,Ra] L4[Sa]; H2 [Ve,Ra][Ju,Sa][ ][Ju]; H3 [ ][ ][Ma][Ma]; H4 [ ][ ][Su,Sa][Ve]; H5 [ ][ ][ ][Me]; H6 [Mo][Ra][Ke][Mo]; H7 [ ][ ][ ][Su]; H8 [Ke][Mo][ ][Me]; H9 [Su,Sa][Ve][Su,Sa][Ve]; H10 [ ][Me][Ma][Ma]; H11 [ ][Su][ ][Ju]; H12 [Ma,Me,Ju][Ma,Ke][Ve,Ra][Sa].
- Occupancy (golden): Su 11, Mo 8, Ma 12, Me 10, Ju 2, Ve 9, Sa 2, Ra 6, Ke 12. Ownership by cusp signs: Su[7] Mo[6] Ma[3,10] Me[5,8] Ju[2,11] Ve[4,9] Sa[1,12] Ra[] Ke[].

### §26.5 Selectable methods (`kp-methods.js`, data in `significator-methods.json`)
`getSignificators(chart, methodId) → {byPlanet, byHouse}`. Implement all 7 ids: `four-step` (above, **[OBSERVED name]; rules verified**), and these **[DESIGNED] definitions** for the other six (names [OBSERVED]; internal rules not observed → **[PENDING OBSERVATION]**):
- `nadi`: only star-lord logic — a planet signifies (a) houses occupied/owned by its star lord, then (b) its own; planets conjunct its star lord join level 1.
- `khullar` (S. P. Khullar): four-step but Rahu/Ketu counted as agents of their sign-lord and conjunct planets; Sun–Moon swap in L2/L4 for houses 5 and 6 omitted (document).
- `baskaran` (K. Baskaran): order **star-lord occupant → star-lord owner → own occupant → own owner**.
- `devaraj` (A. Devaraj): four-step plus **the planet's sub lord's houses** as level 5 (shown merged into L4).
- `multi-stellar`: includes houses signified by every planet that sits in the star of the planet **and** planets in the stars of those.
- `five-step`: four-step with an added **L0 = planets in the sub of the occupant** (shown first). 
Every method returns the same `SignificatorResult` shape (§9.4) so the two tables never change.

## §26.6 Ruling planets (`kp-ruling.js`)
Seven entries in the order of the UI (§12.6): `dayLord` (weekday of the **local** date; for horary/transit "now" use local now; if before sunrise the previous weekday **only if setting `rulingUseSunriseDay`**), `moonSignLord`, `moonStarLord`, `moonSubLord`, `lagnaSignLord`, `lagnaStarLord`, `lagnaSubLord`. Day-lord map: Sun→Su, Mon→Mo, Tue→Ma, Wed→Me, Thu→Ju, Fri→Ve, Sat→Sa. 
**Golden**: weekday of 2000-01-01 = **Saturday → Sa**; Moon sign lord **Ve**, Moon star **Ra**, Moon sub **Ve**; lagna sign lord **Sa**, lagna star **Ra**, lagna sub **Ju**.

## §26.7 Part of Fortune (`kp-fortune.js`)
- Day birth (Sun in houses 7–12 — i.e. above the horizon): `PoF = Asc + Moon − Sun`; night birth (Sun in 1–6): `PoF = Asc + Sun − Moon`; normalise to [0,360). Setting `fortune.mode: 'sunHouse' | 'fixed'` (fixed = always day formula).
- **Golden**: Asc 310.0202, Moon 195.2963, Sun 256.2477 (house 11 → day) → **249.0688° = Sagittarius 9°04′08″** (`ဓနု 09°04′`), lords sign Ju, star **Ke**, sub **Ju**, sub-sub **Ra**.

## §26.8 Transit chart and the time finder (`kp-transit.js`)
- `transitNow(chart)` = `computeChart` for `Date.now()` at the **chart's location and ayanamsa** (houses at the birth place, as the reference's "ကောဇာ" card appears to).
- `findLordChanges({planet, fromMs, toMs, kind:'sub'|'star'|'sign'})`: sample at step `stepMin` (Moon 5 min, Sun/Merc/Venus/Mars 60 min, others 6 h), detect when the `(sign,star,sub)` triple changes, **bisect** to ±1 s, return rows `{startMs, signLord, starLord, subLord}` — one row per change, first row = state at `fromMs`. Handle retrograde (a planet can re-enter a previous sub). Cap results at 400 rows. Cache per planet/day.
- Complexity budget: Moon over 7 days ≤ 200 ms in the worker.

## §26.9 Horary (`kp-horary.js`)
- Number `n ∈ 1…249` (or `1…2193`) → the **ascendant** is the **start longitude of that sub row** (for n=1 → 0°00′00″ Aries; matches "လဂ် မိဿ 00° 00′"). Option `horary.useMid` (default off) uses the middle of the row.
- Planets are computed for the **time of asking**. Houses: find the sidereal-time shift so that Placidus Ascendant equals the target: the tropical target `λ = lon + ay`; the Ascendant rises monotonically through 360° in one sidereal day, so **bisect** `Δt ∈ [0, 0.99727] day` on `unwrap(asc(jd+Δt) − λ)` and compute all cusps at `jd+Δt` (planets stay at `jd`). Unit test: for any `n`, `|asc − start(n)| < 1e-4°` and cusp 10 changes accordingly.
- Result header: **"ဟူးရားနံပါတ် · N"** and lagna chip from the target; no transit chart.
- **TSP** = number-based horary on/off (§11.2): off ⇒ ascendant from the clock (`computeChart`); on ⇒ ascendant from the number. Questions and house sets: `horary-questions.json` (§9.8). Judgment: §26.9b.

### §26.9b Horary judgment (`kp-horary-verdict.js`) [DESIGNED rules, OBSERVED step structure]
`judgeHorary(chart, question, {nowMs}) → HoraryVerdict` (shape §9.9). Question comes from the bank (§9.8): `primaryHouse`, `supportHouses`, `obstructHouses`.
1. **Radicality checks** (each → `{id,pass,note}`): `ascDegree` (ascendant not within 3° of a sign start/end), `moonCondition` (Moon not in the last 3° of its sign and not in 12th from lagna), `rulingAgreement` (the **lagna star lord or sub lord** is among the ruling planets of the moment, or the Moon's star lord is). Overall `radical = all pass`; failed checks add caution lines only.
2. **Cusp sub-lord**: `L = subLord(cusp[primaryHouse])`; take `L`'s four-step signification from `getSignificators(chart,'four-step').byPlanet[L]`.
3. **Scores** with level weights **L1 = 4, L2 = 3, L3 = 2, L4 = 1** (stronger level first): `supportScore = Σ weight(level) × |houses ∩ supportHouses|`, `obstructScore` likewise with `obstructHouses` (houses counted once per level).
4. **Verdict**: `yes` if `support ≥ 1.5 × obstruct` and `support > 0`; `no` if `obstruct ≥ 1.5 × support`; else `mixed`.
5. **Timing**: from `nowMs` list dasha/bhukti/antara periods (next 5 years, worker-chunked) whose lord is a significator of a supporting house (appears in `byHouse[h]` for some `h ∈ support`) **and** is in the ruling planets; return up to 3 windows `{lord, startMs, endMs, level}`.
**Golden test** (golden natal chart used as a horary chart; question "job", `primaryHouse 10`, support `[2,6,10,11]`, obstruct `[5,8,12]`): cusp 10 lords = **star Sa, sub Ju** (sub-row 157); Jupiter's four-step: L1 `[12]`, L2 `[2]`, L3 `[]`, L4 `[2,11]` → **supportScore = 3 + 1 + 1 = 5**, **obstructScore = 4**, ratio 1.25 → verdict **`mixed`**. Cusp sub-lords of the golden chart for further tests: 1 Ra/Ju, 2 Me/Me, 3 Ve/Ra, 4 Mo/Sa, 5 Ra/Sa, 6 Sa/Ve, 7 Ke/Sa, 8 Mo/Sa, 9 Ra/Mo, 10 Sa/Ju, 11 Ke/Me, 12 Su/Ve (star/sub).

## §26.10 Numerology (`numerology.js`) [OBSERVED section list; rules DESIGNED, verified examples]
- `reduce(n, keepMasters=false)`: repeatedly sum digits until 1–9 (optionally stop on 11, 22, 33).
- **Letter values (Pythagorean)**: A J S=1, B K T=2, C L U=3, D M V=4, E N W=5, F O X=6, G P Y=7, H Q Z=8, I R=9. (`system` setting also offers Chaldean — table in the JSON, **[DESIGNED]**.)
- **DOB grid (Lo Shu)**: count digits 1–9 across all digits of `DDMMYYYY`; zeros counted separately; layout **rows `[3 6 9] / [2 5 8] / [1 4 7]`**.
- **Ruling number (အုပ်စိုးကိန်း)** candidate = `reduce(day)`; **Birthday/Conductor (မွေးရက်ကိန်း)** candidate = `reduce(sum of all DOB digits)`; swapped by `numerology.rulingMode` **[PENDING OBSERVATION]**.
- **Life path** = `reduce(reduce(day,true)+reduce(month,true)+reduce(year digits,true), true)`.
- **Name numbers**: expression = reduce(sum all letters, masters); soul urge = vowels (AEIOU, Y excluded); personality = consonants.
- **Pinnacles** (4): `P1=reduce(m+d)`, `P2=reduce(d+y)`, `P3=reduce(P1+P2)`, `P4=reduce(m+y)` with `m,d,y` = reduced month, day, year; age limits `36−lifePath(reduced)`, +9, +18, then to the end. **Challenges**: `C1=|m−d|, C2=|d−y|, C3=|C1−C2|, C4=|m−y|`.
- **Personal year** = `reduce(reduce(day)+reduce(month)+reduce(forecastYear))`; personal month = `reduce(personalYear+month)`.
- **Arrows** (8 lines): 1-2-3, 4-5-6, 7-8-9, 1-4-7, 2-5-8, 3-6-9, 1-5-9, 3-5-7 — *present* when all three digits occur in the DOB, *missing* when none occur.
- **Planes** (rows of the Lo Shu grid): mental `3-6-9`, emotional `2-5-8`, physical `1-4-7`; count = number of DOB digits falling in the row (golden: mental 2 (9,9), emotional 2 (5,8), physical 3 (1,1,1)). **Name grid**: same 3×3 layout filled with the Pythagorean letter values of the name (golden JOHN SMITH counts {1:2,2:1,4:1,5:1,6:1,8:2,9:1}). **Peak calendar year** = birth year + peak end age. **Section builder** `buildSections(result) → [{id,titleKey,kind,data}]` yields the list of §14.3 (count is data-driven).
- **Golden example** (§9.5): DOB 15/08/1991 → grid counts {1:3, 5:1, 8:1, 9:2, 0:1}, rows `["","","99"] / ["","5","8"] / ["111","",""]`; day-reduced 6; digit sum 34→**7**; life path **7**; JOHN SMITH: expression **8** (sum 44), soul urge **6**, personality **11** (29, master kept); pinnacles **5 / 8 / 4 / 1** until ages **29 / 38 / 47 / —**; personal year 2027 = **7**; arrows present `1-5-9`, none missing.

## §26.11 Panchang and Muhurta (`panchang.js`, `muhurta.js`)
All data tables in JSON with `"verified":false` until Kxant checks them.
- **Sunrise/sunset/noon**: NOAA solar position algorithm (own implementation; apparent sunrise at altitude −0.833°) at the chosen city; tests: **Yangon 2026-12-02 ≈ sunrise 06:19, noon 11:55, sunset 17:31** (±2 min) [OBSERVED values].
- **Tithi** = `floor(((moonSid − sunSid) mod 360)/12)+1` (1–30; paksha = ≤15 ဆန်း (waxing) / >15 ကွယ် (waning)); **Karana** = half-tithi index `k=floor(((moon−sun) mod 360)/6)` → names: `k=0` Kimstughna; `1…56` cycle `Bava Balava Kaulava Taitila Gara Vanija Vishti`; `57` Shakuni, `58` Chatushpada, `59` Naga. **Yoga** = `floor(((sunSid+moonSid) mod 360)/(40/3))` → 27 names (Vishkambha … Vaidhriti). **Nakshatra/pada** from Moon. **Vara** = weekday.
- **Rahu Kaal / Yamaganda / Gulika**: split daytime (sunrise→sunset) into 8 equal parts; **part number by weekday (Sun..Sat)**: Rahu `8,2,7,5,6,4,3`; Yamaganda `4,3,2,1,7,6,5`; Gulika `7,6,5,4,3,2,1`.
- **Hora**: 24 horas (day 12 + night 12, each = daytime/12 or nighttime/12), the first hora of the day belongs to the **weekday lord**, then the Chaldean order `Sa Ju Ma Su Ve Me Mo` repeating.
- **Choghadiya**: 8 day + 8 night periods. Names cycle `Udveg Chal Labh Amrit Kaal Shubh Rog`; the day sequence starts with, by weekday (Sun..Sat): `Udveg, Amrit, Rog, Labh, Shubh, Chal, Kaal`; night sequence starts with `Shubh, Chal, Kaal, Udveg, Amrit, Rog, Labh`; quality: Amrit/Shubh/Labh good, Chal neutral, Udveg/Rog/Kaal bad.
- **Do-ghati (muhurta)**: 15 day + 15 night equal parts named in `muhurta-names.json` (first 15: Rudra, Ahi, Mitra, Pitri, Vasu, Vara, Vishvedeva, Vidhi, Satamukhi, Puruhuta, Vahini, Naktanakara, Varuna, Aryaman, Bhaga; night: Girisha, Ajapada, Ahirbudhnya, Pushya, Ashvini, Yama, Agni, Vidhatri, Chanda, Aditi, Jiva, Vishnu, Dyumadgadyuti, Brahma, Samudra) with quality flags.
- **Panchaka**: `r = (tithi + weekdayNo(Sun=1) + nakshatra + lagnaSignNo) mod 9` → 1 Mrityu, 2 Agni, 4 Raja, 6 Chora, 8 Roga are inauspicious; 0,3,5,7 fine.
- **Bhadra**: windows where karana = Vishti.
- **Lagna table**: step through the day in 1-minute increments computing the Ascendant sign; output sign change times.
- **Ceremony tabs [OBSERVED behaviour]** evaluate the **selected date/time**: `evaluateCeremony(id, moment)` → `{ok:boolean, reasons[], nakshatraPada, tithiDay, abhijit:{start,end}, rahuKala:{start,end}}` — **"✓"** when no rule is violated, otherwise **"△ ဤအချိန် မကိုက်ညီပါ — {reasons}"**; `evaluateYoga('sarvarthasiddhi'|'amrita', moment)` → match or **"— ရွေးထားသောအချိန်တွင် မကျရောက်ပါ"**. Sarvartha-siddhi = specific weekday–nakshatra pairs (Sun: Hasta, Mula, Uttara Phalguni, Uttara Ashadha, Uttara Bhadrapada, Pushya, Ashwini; Mon: Rohini, Mrigashira, Pushya, Anuradha, Shravana; Tue: Ashwini, Krittika, Ashlesha, Uttara Bhadrapada; Wed: Rohini, Anuradha, Hasta, Krittika, Mrigashira; Thu: Revati, Anuradha, Ashwini, Pushya; Fri: Revati, Anuradha, Ashwini, Punarvasu, Shravana; Sat: Rohini, Swati, Shravana) **[DESIGNED, verified:false]**; Amrita-siddhi = weekday–nakshatra pairs (Sun Hasta, Mon Mrigashira, Tue Ashwini, Wed Anuradha, Thu Pushya, Fri Revati, Sat Rohini). Abhijit = the 8th of 15 day muhurtas (midday ± 24 min).
- **Ceremony scoring (suggested windows)**: for each time window in the next N days: start 100; subtract per rule from `muhurta-ceremonies.json`: forbidden tithi (−100), forbidden nakshatra (−100), forbidden weekday (−60), Rahu/Yamaganda/Gulika overlap (−40), Bhadra (−60), Panchaka bad (−30), bad yoga (−50), lagna not in preferred list (−30), Moon in 6/8/12 from lagna (−40); bonuses for favourable tithi/nakshatra/weekday (+10 each), for Amrit/Siddhi yoga (+20). Return top windows ≥ 60.

## §26.12 Golden fixtures and numeric acceptance tests
_Run 5 additions_: (a) KP-New ayanamsa on 2026-12-02 ≈ 17:18 UT = **24.1363** (matches the reference's horary header); (b) horary verdict golden of §26.9b (`mixed`, 5 vs 4); (c) 260-question bank validation (§9.8); (d) conjunction synthetic test (§12.10).
`tests/fixtures/golden-chart.json` (create from §9.2). **Input**: `01/01/2000 10:00:00`, Yangon `16.8409 N, 96.1735 E`, TZ 6.5, ayanamsa KP New, mean node, Placidus.
- Ascendant **310.0202° = Aquarius 10°01′13″**; MC **226.6332°**.
- Planets (sidereal °): Su **256.2477**, Mo **195.2963**, Ma **303.9284**, Me **247.5782**, Ju **1.4786**, Ve **217.3774**, Sa **16.6426 (R)**, Ra **101.2992 (R)**, Ke **281.2992 (R)**.
- Cusps 1–12: **310.0202, 346.7056, 19.0969, 46.6332, 72.0082, 98.6193, 130.0202, 166.7056, 199.0969, 226.6332, 252.0082, 278.6193**.
- Tolerance: ≤ 0.0005° for the golden values (Moshier vs future library version).
- Header text: "လဂ် ကုမ် 10° 01′", "အယနံသ 23.7602°".
- **Vedic aspects** (sign-based, full list): `Mo→Ju(7) Mo→Sa(7) Ju→Su(9) Ju→Mo(7) Ju→Me(9) Sa→Mo(7) Sa→Ke(10) Ra→Ve(5) Ra→Ke(7) Ke→Ra(7)` (Mars/Jupiter/Saturn/node special aspects included; same-sign pairs excluded).
- **Western aspects** (orbs: conjunction/trine/square/opposition 8°, sextile 6°; sidereal longitudes; conjunction included [OBSERVED]; **no conjunction occurs in the golden chart** — Sun–Mercury are 8.67° apart; add a synthetic test with 2 planets 3° apart → ပူးယှဉ်): Su–Mo Sextile (0.95°), Su–Sa Trine (0.39°), Mo–Sa Opposition (1.35°), Ma–Me Sextile (3.65°), Ma–Ju Sextile (2.45°), Ma–Ve Square (3.45°), Me–Ju Trine (6.10°). 
- **Dasha**: Rahu balance 6.350 y ("6 နှစ် 4 လ"), maha list and current periods as in §26.3.
- **Vargas (D9, D10, D60, D2)** golden: D9 Su Le, Mo Aq, Ma Sc, Me Ge, Ju Ar, Ve Vi, Sa Le, Ra Li, Ke Ar, **Asc Cp**; D10 Su Ta, Mo Pi, Ma Pi, Me Aq, Ju Ar, Ve Vi, Sa Vi, Ra Ge, Ke Sg; D60 Su Le, Mo Ar, Ma Vi, Me Pi, Ju Ge, Ve Cp, Sa Cp, Ra Ta, Ke Sc; D2 hora: Su/Mo/Ve/Sa/Ra/Ke Cn, Ma/Me/Ju Le.
- Numerology golden: §26.10. Lo Shu mapping test: `loShuRows(counts) → [[3,6,9],[2,5,8],[1,4,7]].map(row=>row.map(d=>String(d).repeat(counts[d])))`.

## §26.13 Dignity, strength (`dignity.js`, `shadbala.js`) [DESIGNED but classical]
- **Exaltation / debilitation** (sign idx): Su 0 / 6; Mo 1 / 7; Ma 9 / 3; Me 5 / 11; Ju 3 / 9; Ve 11 / 5; Sa 6 / 0. **Moolatrikona**: Su Le 0–20°, Mo Ta 3–30°, Ma Ar 0–12°, Me Vi 15–20°, Ju Sg 0–10°, Ve Li 0–15°, Sa Aq 0–20°. **Own signs** per the sign lords table (Su Le; Mo Cn; Ma Ar Sc; Me Ge Vi; Ju Sg Pi; Ve Ta Li; Sa Cp Aq).
- **Natural friendship** (Parashara): Su friends Mo Ma Ju, neutral Me, enemies Ve Sa; Mo friends Su Me, neutral Ma Ju Ve Sa, enemies none; Ma friends Su Mo Ju, neutral Ve Sa, enemy Me; Me friends Su Ve, neutral Ma Ju Sa, enemy Mo; Ju friends Su Mo Ma, neutral Sa, enemies Me Ve; Ve friends Me Sa, neutral Ma Ju, enemies Su Mo; Sa friends Me Ve, neutral Ju, enemies Su Mo Ma. Node dignity optional. **Compound (temporary + natural)** → adhimitra, mitra, sama, shatru, adhishatru.
- **Combust** orbs: Mo 12°, Ma 17°, Me 14° (12° retro), Ju 11°, Ve 10° (8° retro), Sa 15°.
- **Shadbala**: implement Sthana (uccha, saptavargaja, ojayugma, kendradi, drekkana), Dig, Kala (natonnata, paksha, tribhaga, abda/masa/vara/hora, ayana, yuddha), Cheshta, Naisargika (**Su 60, Mo 51.43, Ve 42.86, Ju 34.29, Me 25.71, Ma 17.14, Sa 8.57**), Drik; required minima Su 390, Mo 360, Ma 300, Me 420, Ju 390, Ve 330, Sa 300 (virupas). Provide each component in the detail table; simplifications documented.
- **Vimshopaka weights (sum 20)**: Shadvarga D1 6, D2 2, D3 4, D9 5, D12 2, D30 1. Saptavarga D1 5, D2 2, D3 3, D7 2.5, D9 4.5, D12 2, D30 1. Dashavarga D1 3, D2 D3 D7 D9 D10 D12 D16 D30 1.5 each, D60 5. Shodashavarga D1 3.5, D2 1, D3 1, D4 .5, D7 .5, D9 3, D10 .5, D12 .5, D16 2, D20 .5, D24 .5, D27 .5, D30 1, D40 .5, D45 .5, D60 4. Per-varga points by dignity: own/exalted 20, adhimitra 18, mitra 15, sama 10, shatru 7, adhishatru 5; score = Σ weight × points / 20.

## §26.14 Yogas (`yogas.js`, data `yogas.json`) [DESIGNED; two names OBSERVED]
Each yoga: `{id, nameMy, nameEn, test(chart)→{present,planets,strength}, text:{my,en}}`. Implement at least: **Gajakesari** [OBSERVED] (Jupiter in 1/4/7/10 from Moon), **Budhaditya** [OBSERVED] (Su+Me same sign, not combust-deep), Chandra-Mangala, Guru-Mangala, Panch Mahapurusha (Ruchaka, Bhadra, Hamsa, Malavya, Shasha), Kemadruma, Sunapha, Anapha, Durudhara, Vesi, Vosi, Ubhayachari, Neecha Bhanga, Vipareeta Raja (Harsha, Sarala, Vimala), Raja yoga (kendra–trikona lords), Dhana yoga (2–11 lords), Lakshmi, Saraswati, Amala, Parvata, Kahala, Chamara, Shankha, Bheri, Mridanga, Kalpadruma, Viparita, Parivartana (sign exchange), Kuja dosha (Manglik; 1/2/4/7/8/12 from Lagna/Moon/Venus), Kala Sarpa (all planets between Rahu–Ketu), Shakata, Guru-Chandala, Grahan. Write all explanation texts fresh (40–70 words).

## §26.15 Myanmar calendar (`myanmar-calendar.js`) [DESIGNED algorithm, OBSERVED sample]
Implement the published **Burmese calendar algorithm** (Julian-day arithmetic using the solar-year constant 1577917828/4320000 days, lunar-month constant 29.53058794, era-dependent watat (leap-month) rules): functions `toMyanmar(y,m,d) → {meYear, monthNo, monthName, dayOfMonth, moonPhase, dayOfWeek, isWatat}`, `thingyan(gregYear) → {akyo,akya,akyat,atat,newYear}`, `monthGrid(y,m)`. **Acceptance**: `toMyanmar(2026,12,2)` ⇒ **ME 1388, month Nadaw (နတ်တော်)** (observed on the reference's calendar tab on 2 Dec 2026); ME year = Gregorian − 638 from New-Year's day to 31 Dec, − 639 before it (use this to sanity-check). Thingyan: Akya typically 13–17 April: assert `akya ∈ April 13…17` for every year 1990–2040. Weekday names with 8-day Myanmar week (Wednesday evening = ရာဟု) used in M-Sann.

## §26.16 Varga formulas (`vargas.js`, `public/data/vargas.json`)
Input `lon` (sidereal), output sign index. Let `s=floor(lon/30)`, `d=lon mod 30`, `odd = s%2===0` (Aries = odd sign), `type = s%3` (0 movable, 1 fixed, 2 dual), `elem = s%4` (0 fire, 1 earth, 2 air, 3 water).
| Varga | Division | Rule (output sign) |
|---|---|---|
| D1 | 30° | `s` |
| D2 Hora | 15° | odd: first half Leo(4), second Cancer(3); even: first Cancer, second Leo |
| D3 Drekkana | 10° | `(s + 4·k) % 12`, k=0,1,2 |
| D4 | 7.5° | `(s + 3·k) % 12` |
| D5 | 6° | odd: [Ar,Aq,Sg,Ge,Li][k]; even: [Ta,Vi,Pi,Cp,Sc][k] **[verify]** |
| D6 | 5° | odd: start Aries; even: start Libra; `+k` |
| D7 | 30/7° | odd: start `s`; even: start `(s+6)%12`; `+k` |
| D8 | 3.75° | movable start Aries(0), fixed start Sagittarius(8), dual start Leo(4); `+k` |
| D9 Navamsa | 30/9° | start by element: fire Aries(0), earth Capricorn(9), air Libra(6), water Cancer(3); `+k` |
| D10 | 3° | odd: start `s`; even: start `(s+8)%12`; `+k` |
| D11 | 30/11° | start Aries… `(k + s)%12` **[verify]** |
| D12 | 2.5° | `(s + k)%12` |
| D16 | 30/16° | movable Aries(0), fixed Leo(4), dual Sagittarius(8); `+k` |
| D20 | 1.5° | movable Aries(0), fixed Sagittarius(8), dual Leo(4); `+k` |
| D24 | 1.25° | odd: start Leo(4); even: start Cancer(3); `+k` |
| D27 | 30/27° | fire Aries(0), earth Cancer(3), air Libra(6), water Capricorn(9); `+k` |
| D30 Trimsamsa | unequal | odd: 0–5 Mars→Aries, 5–10 Saturn→Aquarius, 10–18 Jupiter→Sagittarius, 18–25 Mercury→Gemini, 25–30 Venus→Libra; even (reverse): 0–5 Venus→Taurus, 5–12 Mercury→Virgo, 12–20 Jupiter→Pisces, 20–25 Saturn→Capricorn, 25–30 Mars→Scorpio |
| D40 | 0.75° | odd: start Aries; even: start Libra; `+k` |
| D45 | 30/45° | movable Aries(0), fixed Leo(4), dual Sagittarius(8); `+k` |
| D60 | 0.5° | `(s + floor(d·2)) % 12` |
`k` = the index of the part containing `d` (`floor(d/width)`). Rows marked **[verify]** are the least standardised; implement from the table and flag in `DECISIONS.md`. **Golden checks**: §26.12 (D9/D10/D60/D2).

**Validation of every varga (the reference shows inconsistent positions)**: `vargaPosition(lon,N)` returns `{signIdx, degInVarga}` with `degInVarga = ((d mod w)/w)·30` (for D30 use the segment width), always in `[0,30)`. Property tests: (1) D1 equals the input sign/deg; (2) every returned `signIdx ∈ 0..11`; (3) increasing `lon` within a sign walks through varga signs in the formula's order; (4) the golden checks of §26.12.

## §26.17 M-Sann and Sarodaya engines (`msann.js`, `sarodaya.js`) [DESIGNED, data-driven]
- `mahabote({meYear, weekdayNo, targetYear}) → {remainder r, stations:{adhipati,raza,thike,atun,binga,marana,puti}, applies:r}`; station digits `(r+offset)%7` with offsets in §16.1; unit test `r=6` gives the observed digits (adhipati 6, raza 0, thike 4, atun 1, binga 2, marana 5, puti 3).
- `angavijja({weekdayNo,hour,minute}) → number[7][5]` (digits 0–6) from `angavijja.pillars` rules.
- `mahakala({weekdayNo,hour,minute,questionId}) → {table, footer:'{weekday}(စတုတ္ထအခါ)', reading}`.
- `sarodaya({vowelId, letterValues[], sign, deg, min})` per §20.2; `letterValue(ch)` = column number in its 5-letter group (test: ဆ 2, ရ 2, ဒ 3, ဂ 3).
- All four return **structured data** (never HTML) and run in the worker.


---

# PART IV — CHART DRAWING (`src/charts/`)

Five generators share one input (`ChartModel`, §9.6) and return an **SVG string** (`viewBox="0 0 400 400"`, scales to the card width ≈ 300 px in the phone column). Colours come only from the theme CSS variables of §4.1 so the four themes (Classic, Midnight, Lavender, Emerald) need no extra code: the wrapper `<div class="chart-card chart-theme-{theme}">` supplies `--c-*`. The geometry below was **rendered and visually checked** with the golden chart (planets in the right cells, lagna shaded, retrograde red).

## §27.1 Model preparation (`chart-model.js`)
`buildChartModel(chartResult, {style, theme, title, rotation, overlay})` →
- `houses[0..11]` ordered by **actual house number** `n=1..12`: `{n, signIdx (sign of the cusp), cuspLon, planets:[…]}` (planets grouped by **KP house**, from `planet.house`).
- `planets[]` flat: `{id,label (Burmese short name),deg:"3°" (floor of degrees in sign),retro,lon,signIdx (sign of the planet itself),house,transit?}`.
- `ascLon` = ascendant longitude; `rotation` = 1…12 (house shown first, §27.6); `overlay` = transit planets appended to `planets` with `transit:true` (and to their houses' lists by the **radix** cusps).
- **Important**: *house-fixed* styles (North, East) place a planet by its **house**; *sign-fixed* styles (South, Bengali) and the circular chart place it by its **own sign / longitude** — a planet can stand in a sign that is not any cusp's sign (golden chart: Jupiter 1°28′ Aries is in house 2 whose cusp is Pisces). Never derive a planet's sign from its house.
- Label text = `short name + (ဝ if retro) + degrees`; sign numbers are **1–12**, Roman numerals for houses in the circular chart and for sign-relative houses in the Bengali chart.

## §27.2 Style overview
| Style id | UI name | Fixed element | Geometry | Orientation |
|---|---|---|---|---|
| `east-indian` (**default**) | East Indian | **houses** | 3×3 square grid, corner cells split diagonally, centre = title | house 1 top-middle, then anticlockwise |
| `north-indian` | North Indian | **houses** | square + 2 diagonals + inner diamond | house 1 = top rhombus, anticlockwise |
| `south-indian` | South Indian | **signs** | 4×4 ring of 12 cells, centre open | Aries is the cell right of the top-left corner, clockwise |
| `circular` | Circular | longitude | 4 concentric rings | Asc at 9 o'clock, longitude increases anticlockwise |
| `bengali` | Bengali | **signs** | same 3×3 geometry as East Indian | Aries top-middle, signs anticlockwise; numerals show house relative to lagna |
East Indian and Bengali geometry is **[DESIGNED]** (the reference showed both options but only their names were captured — **[PENDING OBSERVATION]**: exact cell order of the reference's East/Bengali charts; change only `E[...]` and `SPOS` tables if Kxant's screenshots differ).

## §27.3 House polygons (viewBox 400)
**North Indian** — outer square `(10,10)–(390,390)`, diagonals, inner diamond `(200,10) (390,200) (200,390) (10,200)`. Regions (vertices):
`1: (200,10)(295,105)(200,200)(105,105)` · `2: (10,10)(200,10)(105,105)` · `3: (10,10)(105,105)(10,200)` · `4: (10,200)(105,105)(200,200)(105,295)` · `5: (10,200)(105,295)(10,390)` · `6: (10,390)(105,295)(200,390)` · `7: (200,390)(105,295)(200,200)(295,295)` · `8: (200,390)(295,295)(390,390)` · `9: (390,390)(295,295)(390,200)` · `10: (390,200)(295,295)(200,200)(295,105)` · `11: (390,200)(295,105)(390,10)` · `12: (390,10)(295,105)(200,10)`. Planet text at the polygon **centroid** (rhombi 3 per row, triangles 2 per row); sign number at the fixed anchors `NSIGN` (near the centre point).
**East Indian / Bengali** — grid offset 8, cell 128 → lines at x,y = 8, 136, 264, 392. Corner cells are split from the **outer corner to the inner corner**; position numbering: `1` top-middle cell, `2` TL upper-right triangle, `3` TL lower-left triangle, `4` left-middle cell, `5` BL upper-left triangle, `6` BL lower-right triangle, `7` bottom-middle, `8` BR lower-left triangle, `9` BR upper-right triangle, `10` right-middle, `11` TR lower-right triangle, `12` TR upper-left triangle. Centre cell shows the chart title.
**South Indian** — 100-px cells, `SPOS` maps sign → (col,row): Pisces (0,0), Aries (1,0), Taurus (2,0), Gemini (3,0), Cancer (3,1), Leo (3,2), Virgo (3,3), Libra (2,3), Scorpio (1,3), Sagittarius (0,3), Capricorn (0,2), Aquarius (0,1). Lagna cell: light fill + short diagonal in its top-left corner; the number in each cell's top-right = house number counted from lagna.
**Circular** — centre (200,200); radii `R = [192 sign ring, 152 cusp ring, 112 planet ring, 62 inner]`. **Angle** of longitude `L` is `θ = 180° + (L − ascLon)` measured anticlockwise from +x (SVG: `x = cx + r·cosθ`, `y = cy − r·sinθ`). Sign boundaries (every 30° of the zodiac) are drawn between rings 0 and 1 with the sign glyph centred at `L = s·30+15`; **house cusps are drawn at their real cusp longitudes** between rings 1 and 3 and Roman numerals sit at the middle of each house arc; planet labels sit at radius `(R[2]+R[3])/2 + 16 ≈ 103` with a short tick on ring 2 at their exact longitude; **collision relaxation** pushes planets closer than **9°** apart (iterative, order-preserving, ≤ 60 iterations).

## §27.4 Reference implementation (string SVG, no dependencies) — `src/charts/index.js`
Implement these generators (you may restructure; keep behaviour and the data attributes):
```js
// Reference implementation of the five chart generators (string SVG, no DOM).
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const attrs=o=>Object.entries(o).map(([k,v])=>` ${k}="${esc(v)}"`).join('');
const poly=(pts,o={})=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}"${attrs(o)}/>`;
const line=(a,b,o={})=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${attrs(o)}/>`;
const text=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central"${attrs(o)}>${esc(t)}</text>`;
const centroid=pts=>[pts.reduce((s,p)=>s+p[0],0)/pts.length,pts.reduce((s,p)=>s+p[1],0)/pts.length];

/** Stack planet labels around (cx,cy): rows of `perRow`, centred. */
function stack(planets,cx,cy,{perRow=2,fs=13,cls='pl'}={}){
  if(!planets.length) return '';
  const rows=[];for(let i=0;i<planets.length;i+=perRow)rows.push(planets.slice(i,i+perRow));
  const lh=fs*1.25,y0=cy-((rows.length-1)*lh)/2;
  return rows.map((r,ri)=>{
    const widths=r.map(p=>(p.label.length+(p.retro?3:0)+String(p.deg).length)*fs*0.55+4);
    const total=widths.reduce((a,b)=>a+b,0);let x=cx-total/2;
    return r.map((p,i)=>{const w=widths[i];const t=text(x+w/2,y0+ri*lh,`${p.label}${p.retro?'(ဝ)':''} ${p.deg}`,
      {class:`${cls}${p.retro?' retro':''}${p.transit?' transit':''}`,'data-planet':p.id,'font-size':fs});x+=w;return t;}).join('');
  }).join('');
}
/** model.planets = flat list [{id,label,deg,retro,lon,signIdx,house,transit?}] (sign-fixed and circular styles use it);
 *  houses[n-1].planets = same planets grouped by KP house (house-fixed styles use it).
 *  houses[] is ordered by ACTUAL house 1..12; position p shows house ((p-1+rot-1)%12)+1. */
const atPos=(model,p)=>model.houses[(p-1+(model.rotation||1)-1)%12];
const wrap=(model,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${model.size} ${model.size}" role="img" aria-label="${esc(model.title)}" class="chart chart-${model.style} chart-theme-${model.theme}"><title>${esc(model.title)}</title><rect width="${model.size}" height="${model.size}" fill="var(--c-card)"/>${body}</svg>`;
const FILL=on=>on?{fill:'var(--c-lagna-fill)'}:{fill:'#000','fill-opacity':0}; // 'transparent' is not understood by every renderer
const strokeLine={stroke:'var(--c-line)','stroke-width':1.6,fill:'none'};

// ---------- North Indian: houses fixed, anticlockwise from top rhombus ----------
const N={ // viewBox 400
 1:[[200,10],[295,105],[200,200],[105,105]], 2:[[10,10],[200,10],[105,105]], 3:[[10,10],[105,105],[10,200]],
 4:[[10,200],[105,105],[200,200],[105,295]], 5:[[10,200],[105,295],[10,390]], 6:[[10,390],[105,295],[200,390]],
 7:[[200,390],[105,295],[200,200],[295,295]], 8:[[200,390],[295,295],[390,390]], 9:[[390,390],[295,295],[390,200]],
 10:[[390,200],[295,295],[200,200],[295,105]], 11:[[390,200],[295,105],[390,10]], 12:[[390,10],[295,105],[200,10]]};
const NSIGN={1:[200,188],2:[105,86],3:[86,105],4:[188,200],5:[86,295],6:[105,314],7:[200,212],8:[295,314],9:[314,295],10:[212,200],11:[314,105],12:[295,86]};
export function northIndian(model){
  let b=`<rect x="10" y="10" width="380" height="380" ${attrs(strokeLine)}/>`+line([10,10],[390,390],strokeLine)+line([390,10],[10,390],strokeLine)+
    poly([[200,10],[390,200],[200,390],[10,200]],strokeLine);
  for(let p=1;p<=12;p++){const h=atPos(model,p),c=centroid(N[p]);
    b+=poly(N[p],{...FILL(p===1),'data-house':h.n,'data-pos':p});
    b+=text(...NSIGN[p],h.signIdx+1,{class:'signno','font-size':12,fill:'var(--c-house-no)'});
    b+=stack(h.planets,c[0],c[1]+(p===1?-8:0),{perRow:p%3===1&&[1,4,7,10].includes(p)?3:2,fs:13});}
  return wrap(model,b);
}
// ---------- East Indian: houses fixed, 3x3 grid with split corners ----------
const G=8,C=128; // padding, cell
const gx=i=>G+i*C;
const E={
 1:[[gx(1),gx(0)],[gx(2),gx(0)],[gx(2),gx(1)],[gx(1),gx(1)]],
 2:[[gx(0),gx(0)],[gx(1),gx(0)],[gx(1),gx(1)]],
 3:[[gx(0),gx(0)],[gx(1),gx(1)],[gx(0),gx(1)]],
 4:[[gx(0),gx(1)],[gx(1),gx(1)],[gx(1),gx(2)],[gx(0),gx(2)]],
 5:[[gx(0),gx(2)],[gx(1),gx(2)],[gx(0),gx(3)]],
 6:[[gx(1),gx(2)],[gx(1),gx(3)],[gx(0),gx(3)]],
 7:[[gx(1),gx(2)],[gx(2),gx(2)],[gx(2),gx(3)],[gx(1),gx(3)]],
 8:[[gx(2),gx(2)],[gx(2),gx(3)],[gx(3),gx(3)]],
 9:[[gx(2),gx(2)],[gx(3),gx(2)],[gx(3),gx(3)]],
 10:[[gx(2),gx(1)],[gx(3),gx(1)],[gx(3),gx(2)],[gx(2),gx(2)]],
 11:[[gx(2),gx(1)],[gx(3),gx(1)],[gx(3),gx(0)]],
 12:[[gx(2),gx(0)],[gx(3),gx(0)],[gx(2),gx(1)]]};
function gridFrame(){let b=`<rect x="${G}" y="${G}" width="${3*C}" height="${3*C}" ${attrs(strokeLine)}/>`;
  for(const i of [1,2]){b+=line([gx(i),G],[gx(i),gx(3)],strokeLine)+line([G,gx(i)],[gx(3),gx(i)],strokeLine);}
  // corner diagonals: outer corner -> inner corner
  b+=line([gx(0),gx(0)],[gx(1),gx(1)],strokeLine)+line([gx(3),gx(0)],[gx(2),gx(1)],strokeLine)+
     line([gx(0),gx(3)],[gx(1),gx(2)],strokeLine)+line([gx(3),gx(3)],[gx(2),gx(2)],strokeLine);return b;}
export function eastIndian(model){
  let b=gridFrame();
  for(let p=1;p<=12;p++){const h=atPos(model,p),pts=E[p],c=centroid(pts);
    b+=poly(pts,{...FILL(p===1),'data-house':h.n});
    const sn=[c[0],c[1]+(pts.length===3?-22:-38)];
    b+=text(sn[0],sn[1],h.signIdx+1,{class:'signno','font-size':12,fill:'var(--c-house-no)'});
    b+=stack(h.planets,c[0],c[1]+(pts.length===3?6:2),{perRow:pts.length===3?1:2,fs:12});}
  b+=text(gx(1)+C/2,gx(1)+C/2,model.title,{'font-size':13,fill:'var(--c-dim)'});
  return wrap(model,b);
}
// ---------- Bengali: SIGNS fixed on the same 3x3 geometry (Aries at position 1, anticlockwise) ----------
export function bengali(model){
  const asc=model.houses[(model.rotation||1)-1].signIdx;
  let b=gridFrame();
  for(let p=1;p<=12;p++){const signIdx=p-1,pts=E[p],c=centroid(pts);
    const inSign=model.planets.filter(p=>p.signIdx===signIdx);
    const isAsc=signIdx===asc;
    b+=poly(pts,{...FILL(isAsc),'data-sign':signIdx});
    b+=text(c[0],c[1]+(pts.length===3?-22:-38),ROMAN[(signIdx-asc+12)%12],{class:'signno','font-size':11,fill:'var(--c-house-no)'});
    b+=stack(inSign,c[0],c[1]+(pts.length===3?6:2),{perRow:pts.length===3?1:2,fs:12});}
  b+=text(gx(1)+C/2,gx(1)+C/2,model.title,{'font-size':13,fill:'var(--c-dim)'});
  return wrap(model,b);
}
// ---------- South Indian: signs fixed in a 4x4 ring ----------
const SPOS=[[1,0],[2,0],[3,0],[3,1],[3,2],[3,3],[2,3],[1,3],[0,3],[0,2],[0,1],[0,0]]; // Aries..Pisces -> (col,row)
export function southIndian(model){
  const asc=model.houses[(model.rotation||1)-1].signIdx, S=100;
  let b=`<rect x="0" y="0" width="400" height="400" ${attrs(strokeLine)}/>`+line([100,0],[100,400],strokeLine)+line([300,0],[300,400],strokeLine)+
        line([0,100],[400,100],strokeLine)+line([0,300],[400,300],strokeLine)+
        line([200,0],[200,100],strokeLine)+line([200,300],[200,400],strokeLine)+line([0,200],[100,200],strokeLine)+line([300,200],[400,200],strokeLine)+
        // centre block is open on the middle rows/cols
        `<rect x="101" y="101" width="198" height="198" fill="var(--c-card)" stroke="none"/>`+
        line([100,100],[300,100],strokeLine)+line([100,300],[300,300],strokeLine)+line([100,100],[100,300],strokeLine)+line([300,100],[300,300],strokeLine);
  for(let s=0;s<12;s++){const [col,row]=SPOS[s],x=col*S,y=row*S,inSign=model.planets.filter(p=>p.signIdx===s);
    b+=`<rect x="${x}" y="${y}" width="${S}" height="${S}" ${attrs({...FILL(s===asc),'data-sign':s,stroke:'none'})}/>`;
    if(s===asc) b+=line([x,y],[x+24,y+24],{stroke:'var(--c-asc)','stroke-width':2});
    b+=text(x+S-12,y+12,((s-asc+12)%12)+1,{class:'signno','font-size':11,fill:'var(--c-house-no)'});
    b+=stack(inSign,x+S/2,y+S/2+6,{perRow:2,fs:12});}
  b+=text(200,200,model.title,{'font-size':14,fill:'var(--c-dim)'});
  return wrap(model,b);
}
// ---------- Circular: angle = 180 + (lon - ascLon), anticlockwise, Asc at 9 o'clock ----------
export function circular(model){
  const cx=200,cy=200,R=[192,152,112,62];  // outer sign ring, cusp ring, planet ring, inner
  const asc=model.ascLon, ang=lon=>(180+(lon-asc))*Math.PI/180;
  const P=(r,lon)=>[+(cx+r*Math.cos(ang(lon))).toFixed(2),+(cy-r*Math.sin(ang(lon))).toFixed(2)];
  let b=R.map(r=>`<circle cx="${cx}" cy="${cy}" r="${r}" ${attrs(strokeLine)}/>`).join('');
  // sign divisions every 30° of ZODIAC (fixed to sign boundaries), cusp lines at actual cusp longitudes
  for(let s=0;s<12;s++){const lon=s*30;b+=line(P(R[0],lon),P(R[1],lon),{stroke:'var(--c-line-soft)','stroke-width':1});
    b+=text(...P((R[0]+R[1])/2,lon+15),['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'][s],{'font-size':14,fill:'var(--c-dim)'});}
  model.houses.forEach(h=>{b+=line(P(R[1],h.cuspLon),P(R[3],h.cuspLon),strokeLine);
    const nextCusp=model.houses[h.n%12].cuspLon, mid=h.cuspLon+((nextCusp-h.cuspLon+360)%360)/2;
    b+=text(...P((R[1]+R[2])/2+14,mid),ROMAN[h.n-1],{'font-size':11,fill:'var(--c-house-no)'});});
  // planets with angular collision relaxation (min gap 9°)
  const all=model.planets;
  const pos=relax(all.map(p=>p.lon),9);
  all.forEach((p,i)=>{const [x,y]=P((R[2]+R[3])/2+16,pos[i]),[x0,y0]=P(R[2],p.lon);
    b+=line([x0,y0],P(R[2]-6,p.lon),{stroke:'var(--c-line-soft)'});
    b+=text(x,y,`${p.label}${p.retro?'(ဝ)':''}`,{class:`pl${p.retro?' retro':''}`,'font-size':12,'data-planet':p.id});});
  b+=text(cx,cy,model.title,{'font-size':13,fill:'var(--c-dim)'});
  return wrap(model,b);
}
/** push angularly-close values apart (iterative, keeps order). */
export function relax(lons,gap){const idx=lons.map((l,i)=>i).sort((a,b)=>lons[a]-lons[b]);const v=idx.map(i=>lons[i]);
  for(let it=0;it<60;it++){let moved=false;for(let i=0;i<v.length;i++){const j=(i+1)%v.length;let d=(v[j]-v[i]+360)%360;if(v.length>1&&d<gap&&d>=0){const push=(gap-d)/2;v[i]-=push;v[j]+=push;moved=true;}}if(!moved)break;}
  const out=[];idx.forEach((i,k)=>out[i]=((v[k]%360)+360)%360);return out;}
export const generators={'north-indian':northIndian,'east-indian':eastIndian,'south-indian':southIndian,'circular':circular,'bengali':bengali};
export function renderChart(model){return generators[model.style](model);}
```

## §27.5 Themes
`chart-themes.js` exports `THEMES = ['classic','midnight','lavender','emerald']` and a label map `{classic:'Classic', midnight:'Midnight', lavender:'Lavender', emerald:'Emerald'}` (names are used as-is in the dropdown, [OBSERVED]). Token sets are in §4.1. Midnight and Emerald also need the `ChartCard` frame (`background:var(--c-bg); border:1px solid var(--c-line-soft); border-radius:var(--r-lg)`). **Contrast test**: for every theme `--c-text` on `--c-card` ≥ 4.5:1 and `--c-retro` on `--c-card` ≥ 3:1 (automated with a tiny luminance function).

## §27.6 House rotation ("၁ တန့်ဘာဝ … ၁၂ တန့်ဘာဝ") [OBSERVED control, DESIGNED semantics]
`rotation = k` redraws the chart so **house k is treated as the first house**: position `p` shows actual house `((p−1+k−1) mod 12)+1`, **but house numbers are re-labelled `p`** (the shown "1" is house k) — implemented by `atPos(model,p)`; sign numbers stay the true sign numbers; the lagna shading follows house k's cusp. Sign-fixed styles keep cells where they are and move the "1" marker/diagonal to house k's cusp sign. Default 1. Persist per session only.

## §27.7 Interaction and accessibility
- Every region carries `data-house` (or `data-sign`) and every planet `<text data-planet="Ju">`; the card attaches **one delegated click handler** that shows the tooltip (§12.1).
- The `<svg>` has `role="img"` and `aria-label` = title; the card also renders an **off-screen `<table>`** listing each house with its sign and planets (screen readers), and the `DataTable` tabs already offer the same data.
- Retrograde is shown by colour **and** by "(ဝ)" text (never colour alone).
- Print: `print.css` forces `--c-card:#fff` etc. so the Ebook charts are legible on paper in any theme.
- Re-render budget: ≤ 20 ms per chart on a mid-range phone; no layout thrash (generate string once, assign `innerHTML` of a sanitized container; labels come from our own constants, never user text — the **title** is escaped by `esc`).

## §27.8 Chart tests (`tests/charts-*.test.mjs`)
- For each style render the golden model; assert it is well-formed (`DOMParser`/regex check for balanced tags), contains **12 regions** (`data-house` count 12 for North/East, `data-sign` count 12 for South/Bengali), and contains the golden labels: Moon `လ 15°`, Saturn `စနေ(ဝ) 16°`, Rahu `ရာဟု(ဝ) 11°`.
- North Indian: Jupiter and Saturn are in region **2**; Mars and Ketu in region **12**; Venus in **9**; Moon in **8**; Sun in **11**; Mercury in **10**; Rahu in **6**.
- South Indian: Jupiter and Saturn in the **Aries** cell; Mars in the **Aquarius** cell (lagna shaded); Venus in **Scorpio**.
- Circular: with `ascLon=310.0202` the Ascendant point `(cx−r, cy)` is at **180°** (x < cx, y ≈ cy); the Moon (195.2963°) lies at angle `180+(195.2963−310.0202)=65.28°` → upper right quadrant; relax(`[10,12,14]`,9) returns values at least 9° apart and in the same order.
- Rotation: `rotation=3` → region 1 shows house 3.
- Themes: contrast checks of §27.5.


---

# PART V — BACKEND (Supabase) AND DEPLOYMENT

## §28.1 Environment and brand config
`.env.example`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_TRIAL_HOURS=72` (display only; the server value wins), `VITE_BASE=./`. Server secrets (Edge Function only): `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `PHONE_HASH_SALT`, `TRIAL_HOURS=72`, `SUPABASE_SERVICE_ROLE_KEY`. `src/config/brand.js`:
```js
export const BRAND = {
  name: '{{APP_NAME}}', version: '{{APP_VERSION}}',
  telegramChannelUrl: '{{TELEGRAM_CHANNEL_URL}}', telegramBot: '{{TELEGRAM_BOT_USERNAME}}',
  support: '{{SUPPORT_CONTACT}}', sourceUrl: '{{SOURCE_URL}}',
  trialHours: Number(import.meta.env.VITE_TRIAL_HOURS ?? 72),
};
export const trialLabel = (h, lang='my') => h % 24 === 0
  ? (lang==='my' ? `${toMy(h/24)} ရက်` : `${h/24} day${h/24>1?'s':''}`)
  : (lang==='my' ? `${toMy(h)} နာရီ` : `${h} hour${h>1?'s':''}`);
```

## §28.2 Schema (`supabase/schema.sql`)
```sql
create extension if not exists pgcrypto;

create table public.profiles(
  id uuid primary key references auth.users on delete cascade,
  display_name text not null default '',
  avatar_path text, created_at timestamptz default now());

create table public.wallets(
  user_id uuid primary key references auth.users on delete cascade,
  balance_mmk bigint not null default 0 check (balance_mmk >= 0));

create table public.wallet_ledger(
  id bigserial primary key, user_id uuid not null references auth.users on delete cascade,
  delta_mmk bigint not null, reason text not null,         -- 'topup','numerology','book','plan'
  ref text, created_at timestamptz default now());

create table public.topups(
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  amount_mmk bigint not null check (amount_mmk >= 1000), status text not null default 'pending'
  check (status in ('pending','paid','rejected','expired')), ref text unique, created_at timestamptz default now(), paid_at timestamptz);

create table public.entitlements(
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  module text not null check (module in ('*','kp','trisakka','msann','numerology','muhurta','tarot')),
  plan text not null check (plan in ('free','standard','premium')),
  source text not null check (source in ('purchase','trial','key','admin')),
  starts_at timestamptz not null default now(), expires_at timestamptz);
create index on public.entitlements(user_id, module, expires_at);

create table public.charts(                 -- saved charts: module ∈ kp-natal|kp-horary|trisakka|msann (+ updated_at, deleted_at for sync)
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
  module text not null, name text not null default '', input jsonb not null, result jsonb, created_at timestamptz default now());
create index on public.charts(user_id, module, created_at desc);

create table public.notifications(
  id uuid primary key default gen_random_uuid(), user_id uuid references auth.users on delete cascade,  -- null = broadcast
  type text not null check (type in ('trial','announcement','update','remedy','system')),
  title text not null, body text not null default '', created_at timestamptz default now());
create table public.notification_reads(
  user_id uuid references auth.users on delete cascade, notification_id uuid references public.notifications on delete cascade,
  read_at timestamptz default now(), primary key(user_id, notification_id));

create table public.books(
  id text primary key, title text not null, description text not null default '', category text not null check (category in ('kp','course','other')),
  pages int, size_mb numeric(6,1), lang text default 'my', price_mmk int not null default 0, cover_path text, pdf_path text, preview_pages int default 3, sort int default 0, published boolean default true);
create table public.purchases(user_id uuid references auth.users on delete cascade, book_id text references public.books, price_mmk int not null, created_at timestamptz default now(), primary key(user_id, book_id));

create table public.courses(
  id text primary key, tab text not null check (tab in ('traditional','kp')), position int not null, title text not null,
  level text not null default '', grp text not null check (grp in ('violet','blue','orange')), body text default '', published boolean default true);

create table public.access_keys(code_hash text primary key, module text not null, plan text not null, days int, bound_email text, used_by uuid, used_at timestamptz);

-- trial: one per phone (hash) and one per user
create table public.trial_checkouts(token uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade, created_at timestamptz default now(), used_at timestamptz);
create unique index trial_checkouts_one_open on public.trial_checkouts(user_id) where used_at is null;
create table public.trial_grants(user_id uuid primary key references auth.users on delete cascade, phone_hash text not null unique, hours int not null, granted_at timestamptz default now());
```
**Trigger** `handle_new_user`: on `auth.users` insert → `profiles(display_name = split_part(email,'@',1))`, `wallets(0)`.

## §28.3 Row-level security (`policies.sql`) — enable RLS on **every** table
- `profiles`: select/update own row (`id = auth.uid()`); no insert/delete from client.
- `wallets`, `wallet_ledger`, `topups`, `entitlements`, `purchases`, `trial_grants`: **select own only**; **no client writes** (only SECURITY DEFINER RPCs and the service role).
- `charts`: select/insert/update/delete where `user_id = auth.uid()`.
- `notifications`: select where `user_id is null or user_id = auth.uid()`; no client writes. `notification_reads`: select/insert own.
- `books`, `courses`: select where `published`; storage bucket `book-pdfs` **private**; `book-covers` public; `avatars` public-read, write own folder `avatars/{uid}/*`.
- `access_keys`, `trial_checkouts`: **no client access** (RPC only).

## §28.4 RPCs (`functions.sql`) — all `security definer set search_path = public`
```sql
create function public.has_entitlement(p_module text) returns boolean language sql stable security definer as $$
  select exists(select 1 from entitlements e where e.user_id=auth.uid() and e.plan='premium'
    and e.module in (p_module,'*') and e.starts_at<=now() and (e.expires_at is null or e.expires_at>now())) $$;

create function public.consume_wallet(p_reason text, p_amount int) returns bigint language plpgsql security definer as $$
declare nb bigint; begin
  update wallets set balance_mmk = balance_mmk - p_amount where user_id=auth.uid() and balance_mmk >= p_amount returning balance_mmk into nb;
  if nb is null then raise exception 'insufficient_funds' using errcode='P0001'; end if;
  insert into wallet_ledger(user_id,delta_mmk,reason) values(auth.uid(),-p_amount,p_reason); return nb; end $$;

create function public.credit_wallet(p_user uuid, p_amount int, p_reason text, p_ref text) returns void language plpgsql security definer as $$
begin  -- service role only (revoke from anon/authenticated)
  update wallets set balance_mmk = balance_mmk + p_amount where user_id=p_user;
  insert into wallet_ledger(user_id,delta_mmk,reason,ref) values(p_user,p_amount,p_reason,p_ref); end $$;
revoke all on function public.credit_wallet from anon, authenticated;

create function public.start_trial_checkout() returns uuid language plpgsql security definer as $$
declare t uuid; begin
  if exists(select 1 from trial_grants where user_id=auth.uid()) then raise exception 'trial_already_used'; end if;
  delete from trial_checkouts where user_id=auth.uid() and used_at is null and created_at < now()-interval '15 minutes';
  insert into trial_checkouts(user_id) values(auth.uid()) on conflict (user_id) where used_at is null do update set created_at=now() returning token into t;
  return t; end $$;

create function public.grant_trial(p_token uuid, p_phone_hash text, p_hours int) returns void language plpgsql security definer as $$
declare uid uuid; begin  -- service role only
  select user_id into uid from trial_checkouts where token=p_token and used_at is null and created_at > now()-interval '15 minutes' for update;
  if uid is null then raise exception 'invalid_token'; end if;
  insert into trial_grants(user_id,phone_hash,hours) values(uid,p_phone_hash,p_hours);     -- unique violation = already used (user or phone)
  update trial_checkouts set used_at=now() where token=p_token;
  insert into entitlements(user_id,module,plan,source,expires_at) values(uid,'*','premium','trial',now()+make_interval(hours=>p_hours));
  insert into notifications(user_id,type,title,body) values(uid,'trial','Trial activated','Premium is unlocked for '||p_hours||' hours.');
end $$;
revoke all on function public.grant_trial from anon, authenticated;
```
Also: `redeem_key(p_code text)`, `purchase_book(p_book text)` (debits wallet, inserts purchase), `buy_plan(p_module,p_plan,p_days)` (debits wallet, inserts entitlement, **price read from the `plans` table/JSON mirror on the server, never from the client**), `delete_my_account()` (deletes the auth user; cascades), `sign_book_url(p_book)` (Edge Function that checks purchase and returns a 10-minute signed URL).
Notification text in the DB is stored in **Burmese** by the webhook (generated from the same `trialLabel`).

## §28.5 Telegram webhook (`supabase/edge/telegram-webhook.ts`)
1. Verify header `X-Telegram-Bot-Api-Secret-Token === TELEGRAM_WEBHOOK_SECRET`; reject otherwise.
2. On message text `/start checkout_<uuid>`: store `{chat_id, token}` in a short-lived KV table (or reply keyboard state) and send a **contact-request keyboard** ("ဖုန်းနံပါတ်ကို မျှဝေရန်"). **[DESIGNED]**
3. On `message.contact` where `contact.user_id === message.from.id` (must be the user's *own* contact): `e164 = normalise(contact.phone_number)`, `phone_hash = sha256(PHONE_HASH_SALT + e164)`; call `grant_trial(token, phone_hash, TRIAL_HOURS)` with the service-role client.
4. Success → reply `"{label} Trial ရယူပြီးပါပြီ။ {{APP_NAME}} ကို ပြန်ဖွင့်ပါ။"`; unique-violation → reply "ဤဖုန်းနံပါတ်ဖြင့် Trial ရယူပြီးဖြစ်ပါသည်။"; invalid/expired token → "Link သက်တမ်းကုန်သွားပါပြီ။ App ထဲမှ ပြန်နှိပ်ပါ။"
5. Never log the phone number; store only the hash.
6. Add a second webhook `payments-webhook` (admin-confirmed top-ups) with its own secret; it calls `credit_wallet` and marks `topups.status='paid'`.

## §28.6 PWA and deployment
- `manifest.webmanifest` (`name`,`short_name`,`start_url:"./#home"`,`display:"standalone"`,`background_color:"#f5f9ff"`,`theme_color:"#4f46e5"`, icons 192/512 + maskable).
- `sw.js` (hand-written): precache `index.html`, hashed JS/CSS, fonts, `/data/*.json`, WASM; runtime cache-first for images/covers; **network-first for Supabase** (never cache auth); versioned cache name with cleanup; skip waiting + "အသစ်ရနိုင်ပါပြီ · ပြန်ဖွင့်ရန်" toast.
- `vite.config.js`: `base:'./'`, `build.target:'es2022'`, `assetsInlineLimit:0` for WASM, manual chunks: `engine` (swisseph), `pdf` (pdfjs), `qr`; `worker.format:'es'`.
- `.github/workflows/deploy-pages.yml`: checkout → setup-node 20 → `npm ci` → `npm test` → `npm run build` → `actions/upload-pages-artifact` (`dist`) → `actions/deploy-pages`; copy `index.html` to `404.html`; `.nojekyll`.
- **Hash routing** means no server rewrite rules are needed.
- Lighthouse budgets (mobile): Performance ≥ 90, A11y ≥ 95, initial JS ≤ 120 KB gzip (engine, PDF.js and tarot lazy-loaded), LCP < 2.5 s on 4G.


---

# PART VI — PHASE PROMPTS (copy one at a time into Cursor)

Each prompt is **self-contained**: it assumes `.cursor/rules/00-master.mdc` (§2–§9) is active and `docs/PROMPT.md` is available as `@docs/PROMPT.md`. After each phase: run its checklist, `npm test`, `npm run build`, commit (`git commit -m "P{n}: …"`).

## §29.P1 — Scaffold, tokens, shell, router, i18n, Home
```
PHASE P1. Read @docs/PROMPT.md §3, §4, §5, §6, §7, §8, §10. Build the project skeleton and the Home screen.
Create: package.json (vite@7, @supabase/supabase-js, @swisseph/browser, pdfjs-dist, qrcode; devDeps playwright), vite.config.js (base './'),
index.html, src/main.js, src/config/{brand,env,constants,features}.js, src/core/{router,store,i18n,dom,format,storage,errors,bus}.js,
src/styles/{tokens,base,layout,components,screens,print}.css (tokens.css EXACTLY as §4), src/i18n/{my,en}.json (all keys of §8),
src/ui/* components listed in §6 (all of them as working functions; Icon set as inline SVG), src/screens/home.js, src/screens/stub.js (a "coming soon" card for other routes),
LICENSE (AGPL-3.0), LICENSING.md, NOTICE, ASSETS.md, DECISIONS.md, README.md, tests/ui-i18n.test.mjs.
Signatures: router: navigate(hash,{replace}), back(), onRoute(cb); store: get(k), set(k,v), subscribe(k,cb); i18n: t(key,params), setLang(l), formatNumber(n,{my}).
Rules: no framework; Home exactly as §10 (2×5 tile grid in the order of §2, floating nav, welcome modal rules, language pills only on Home).
Acceptance checklist:
[ ] npm run dev serves Home; width of .col is ≤ 340px at 1920px viewport and fills the phone at 390px.
[ ] 10 tiles in the §2 order; each opens its hash (stub OK); typing a hash in the URL bar routes correctly (real router).
[ ] Language pills switch every visible string; node --test verifies my.json and en.json have identical key sets.
[ ] Welcome modal: appears on first visit, "နောက်မှ ကြည့်မည်" dismisses for `promo.intervalDays` (default 7), blocks page clicks until dismissed, Esc closes, focus is trapped.
[ ] tokens.css contains every variable in §4; no hard-coded hex in components.css/screens.css (a test greps for #[0-9a-f]{6} outside tokens.css and the chart themes).
[ ] Burmese text renders with Noto Sans Myanmar (self-hosted), line-height ≥ 1.7.
[ ] LICENSE, LICENSING.md and the "Source code" link placeholder exist.
[ ] **Run 5**: language toggle to English shows "💵 MMK 0", "Astrology Systems", the 10 English tile names (incl. Sarodaya, translated), nav "Home · Top Up · Profile", subtitle "KP Astrology"; the choice persists after reload; promo modal reads `PromoModal` config (`intervalDays`) and blocks page clicks until dismissed.
```

## §29.P2 — Ephemeris and KP tables (engine core)
```
PHASE P2. Read @docs/PROMPT.md §26.0, §26.1, §26.2, §9.2 and the master rules. Implement the engine foundation. No UI.
Create: src/engine/{ephemeris,time,zodiac,kp-tables,worker}.js, src/core/engine-client.js, tests/helpers/swe-node.mjs (fetch patch for file: URLs),
tests/engine-ephemeris.test.mjs, tests/engine-tables.test.mjs, public/data/kp-signs.json.
Signatures:
  initEphemeris(): Promise<void>
  julianDayUT({y,m,d,hh,mm,ss,tz}): number
  ayanamsaDeg(jdUT,id): number              // id 'lahiri'|'raman'|'kp-new'|'kp-old'
  tropicalPlanet(jdUT,planetId): {lon,lat,speed}
  placidusHouses(jdUT,lat,lon): {cusps:number[12], asc:number, mc:number}   // tropical, cusps[0] is house 1
  buildTables(): {subs:Row[249], subsubs:Row[2193]}
  lordsAt(lonDeg): {sign,star,sub,subSub,nakshatra,subNo,subSubNo}
Acceptance (all as unit tests):
[ ] julianDayUT({2000,1,1,10,0,0,tz 6.5}) = 2451544.6458333 (±1e-6).
[ ] ayanamsa at that moment: lahiri 23.857079, raman 22.410777, kp-new 23.760226, kp-old 23.780351 (±1e-5).
[ ] subs.length 249, subsubs.length 2193, contiguous, first a=0, last b=360°.
[ ] Row 1 Ke/Ke 0°→0°46′40″; row 2 Ke/Ve →3°00′; row 22 and 23 both Su/Ra split at 30°; split pairs (62,63) (105,106) (145,146) (188,189) (228,229); last row Me/Sa.
[ ] lordsAt(195.2963) → sub-row 135 star Ra sub Ve subSub Ve; lordsAt(256.2477) → row 178 star Ve sub Mo; lordsAt(310.0202) → row 214 star Ra sub Ju; lordsAt(249.0688) → row 173 Ke/Ju, sub-sub row 1525.
[ ] boundary: lordsAt(30) belongs to row 23; lordsAt(359.99999) is row 249; lordsAt(360) equals lordsAt(0).
[ ] Placidus fails at lat 70 → falls back to Porphyry and flags it.
[ ] The worker answers a 'kp.chart' ping and engine-client rejects with ENGINE_TIMEOUT after the watchdog.
```

## §29.P3 — KP chart, dasha, significators, ruling planets, fortune, aspects, methods
```
PHASE P3. Read @docs/PROMPT.md §9.2–§9.4, §26.3–§26.9, §26.12. Implement the KP computations as pure functions on top of P2.
Create: src/engine/{kp-chart,kp-dasha,kp-significators,kp-methods,kp-ruling,kp-aspects,kp-fortune,kp-transit,kp-horary,dignity}.js,
tests/fixtures/golden-chart.json (from §9.2), tests/fixtures/golden-dasha.json (§9.3), tests/fixtures/golden-sig.json (§9.4), tests/engine-kp.test.mjs.
Signatures:
  computeChart(input: ChartInput): ChartResult
  vimshottari(chart, {yearLen=365.25}): DashaResult ; expandDasha(period): Period[] ; currentAt(dasha, ms): {maha,bhukti,antara,sookshma}
  getSignificators(chart, methodId): {byPlanet, byHouse}          // 7 method ids
  rulingPlanets(chart, atMoment): {dayLord,moonSignLord,moonStarLord,moonSubLord,lagnaSignLord,lagnaStarLord,lagnaSubLord}
  partOfFortune(chart): {lon,signIdx,degInSign,lords}
  vedicAspects(chart): {planetToPlanet:[{from,to,n}], planetToHouse:[{from,house}]} ; westernAspects(chart,{orbs}): Aspect[]   // includes conjunction
  transitNow(chart, nowMs): ChartResult ; findLordChanges({chart,planet,fromMs,toMs}): Row[]
  horaryChart(input): ChartResult      // bisect for the ascendant
Acceptance — golden chart 01/01/2000 10:00:00 Yangon 16.8409N 96.1735E tz 6.5 KP New mean node:
[ ] asc 310.0202 (Aquarius 10°01′13″), mc 226.6332; planets Su 256.2477 Mo 195.2963 Ma 303.9284 Me 247.5782 Ju 1.4786 Ve 217.3774 Sa 16.6426(R) Ra 101.2992(R) Ke 281.2992(R) (tolerance 0.0005°).
[ ] cusps 1–12 equal §26.12; every planet's house equals the JSON of §9.2; owns lists equal.
[ ] dasha: birth nakshatra 15, lord Ra, balance 6.350y → "6 နှစ် 4 လ"; maha dates of §26.3; currentAt(2026-12-02) = Sa/Me/Ra/Ra with the ranges of §9.3.
[ ] four-step significators equal the two golden tables of §26.4 (planet L1..L4 and house L1..L4) exactly (order-insensitive sets).
[ ] ruling planets: Sa, Ve, Ra, Ve, Sa, Ra, Ju. Part of Fortune 249.0688 Sg 9°04′08″ star Ke sub Ju sub-sub Ra.
[ ] vedic aspects equal the list in §26.12 (incl. "Ju→Su (9)"); western aspects equal the 7 pairs with orbs ±0.01.
[ ] all 7 method ids return the same shape; unknown id throws; four-step is the default.
[ ] horary number 1 → asc exactly 0° Aries; for n in {1,100,249,1000(2193-mode)} |asc − start(n)| < 1e-4°.
[ ] findLordChanges(Moon, now, +7d) returns ≥ 10 rows in < 200 ms, sorted, each row's lords match lordsAt at that instant.
[ ] **Run 5**: vedic aspect sets Mars 4/7/8, Jupiter 5/7/9, Saturn 3/7/10, Rahu & Ketu 5/7/9, others 7 (nodes ON by default); westernAspects includes conjunction (synthetic 3° pair → "ပူးယှဉ်"; golden chart has none, because Su–Me is 8.67°); `partOfFortune` returns the 5 lord cells (sign, star, sub, sub-sub ⇒ ရာသီ/နက္ခတ်/ဘုတ္တိ/ဝိဘုတ္တိ).
[ ] ayanamsa on 2026-12-02 17:18 UT: kp-new 24.1363 (±1e-3), lahiri 24.2331, raman 22.7868.
[ ] `judgeHorary` (§26.9b) golden: cusp-10 lords Sa/Ju, scores 5 vs 4 → "mixed"; the 12 cusp sub-lords of §26.9b match (reuse the 249 table).
```

## §29.P4 — Chart drawing (5 styles × 4 themes)
```
PHASE P4. Read @docs/PROMPT.md §4.1, §9.6, §27 completely. Build the SVG chart generators and a ChartCard component.
Create: src/charts/{chart-model,chart-themes,east-indian,north-indian,south-indian,circular,bengali,index}.js, src/ui/ChartCard.js, src/styles (chart themes in tokens.css),
tests/charts-*.test.mjs. Use the reference implementation in §27.4 as the starting point; split per file; keep data attributes.
Acceptance:
[ ] renderChart(model) works for style ∈ {east-indian,north-indian,south-indian,circular,bengali} and returns well-formed SVG with viewBox 0 0 400 400.
[ ] §27.8 tests all pass (regions per house/sign, planet placement for the golden chart, circular angle of the Moon = 65.28°, relax() ≥ 9° gaps, rotation).
[ ] ChartCard shows "● လ · လဂ်" and "↶ R · နောက်ပြန်" legend; retrograde red + "(ဝ)"; tooltip on tap; off-screen table for screen readers.
[ ] 4 themes switch by class only; contrast tests pass; Midnight chart readable.
[ ] Overlay view "မူလ + ကောဇာ" draws transit planets with prefix "T" in --c-accent.
[ ] House rotation 1–12 works for all styles (§27.6).
[ ] Visual smoke: a Playwright test renders each style/theme and saves PNGs (no pixel assertions, just no console errors).
```

## §29.P5 — KP entry, calculating, result screen (12 tabs)
```
PHASE P5. Read @docs/PROMPT.md §11.1, §11.3, §11.4, §12 completely, §6 (TabStrip, DataTable, Accordion, FixedCTA). Build #entry (natal), #calculating, #result/:id.
Create: src/screens/{entry,calculating,location-picker}.js, src/screens/result/{index,tab-charts,tab-summary,tab-planets,tab-houses,tab-dasha,tab-ruling,tab-sig-planets,tab-sig-houses,tab-methods,tab-aspects-east,tab-aspects-west,tab-fortune}.js, public/data/cities.json (≥ 300 cities incl. all Myanmar regional capitals, UTC offsets),
src/services/charts-repo.js (IndexedDB + Supabase later), tests/ui-result.test.mjs (jsdom or Playwright).
Behaviour: submit → store ChartInput → #calculating (spinner caption "Swiss Ephemeris ဖြင့် ဇာတာတွက်နေပါသည်…" + name) → engine-client 'kp.chart' → #result/:id.
Acceptance (golden input prefilled via a "dev: load golden" query ?golden=1):
[ ] Form: fields in the §11.1 order, defaults (today, now, KP New, Yangon, N 16.8409, E 96.1735, TZ 6.5 disabled), validation, sub-nav တွက်ရန်/Plans/Key ထည့်ရန်.
[ ] Header chips read "↗ လဂ် ကုမ် 10° 01′" and "◎ အယနံသ 23.7602°" and the line "Yangon, Myanmar · UTC+6.5".
[ ] 12 tabs in the exact order of §12.0; keyboard navigation; ?tab= deep link; FixedCTA "မူလဇာတာအဟောများကြည့်ရန်" on every tab.
[ ] Tab 1: 4 selects labelled Layout/Theme/View/House rotation; two charts မူလဇာတာ + ကောဇာဇာတာ; legend; finder card (planet select + "◷ အချိန်ရှာမည်" button, table columns as §12.1).
[ ] Tab 3 rows in order နေ လ ဂါ ဟူး ပူး ကြာ စနေ ရာဟု(ဝ) ကိတ်(ဝ), 6 columns exact; tab 4 12 rows; tab 5 birth card "နက္ခတ် ၁၅ · ရာဟု" + "6 နှစ် 4 လ", green current card, accordion 9 maha → bhukti → antara → sookshma.
[ ] Tab 6 two blocks × 7 rows with the exact Burmese row labels; tabs 7/8 columns exact; tab 9 select with 7 options re-renders both tables; tab 10 contains "ကြာသပတေး → တနင်္ဂနွေ (9 တန့်)"; tab 11 lists the 7 golden pairs; tab 12 "ဓနု 09°04′".
[ ] Location picker: modal title "မြို့ရွေးချယ်ရန်", search placeholder, Myanmar cities first, × closes, no-result row.
[ ] Calculation never blocks the UI (worker); error card on failure.
[ ] **Run 5**: MM toggle on the form switches chart/table labels between Burmese short names and Latin (persisted `settings.chartLabels`); tab 10 shows the two sections "ဂြိုဟ် အချင်းချင်း အမြင်များ" and "ဂြိုဟ်မှ အိမ်များသို့ အမြင်များ"; tab 11 shows types ပူးယှဉ်/Trine/Sextile/Square/Opposition plus the "အမြင်အညွှန်းများ (Aspect Legend)" box with the 4 lines; tab 12 "ကံလဂ် (Fortuna)" has the 5 cells; file icon opens "သိမ်းထားသောမူလဇာတာများ" (avatar initial, name, "D/M/YYYY · City", ×) and a row click loads the form.
[ ] Saved charts survive a page reload (IndexedDB) and sync after login (charts-repo test).
```

## §29.P6 — Horary, readings, Ebook
```
PHASE P6. Read @docs/PROMPT.md §11.2, §12.12, §13, §26.9 and §9.2. Add the horary form/result and the 13-topic readings with Ebook export.
Create: src/screens/{horary,readings}.js, src/engine/kp-readings.js, public/data/{horary-questions,kp-topics}.json, public/data/readings/{13 topics}.{my,en}.json (own-written variants, ≥ 3 per outcome),
src/services/ebook.js, src/styles/print.css, tests/engine-readings.test.mjs.
Acceptance:
[ ] Horary tab: question select (≥ 20 questions, first "အလုပ်ရမလား၊ ဘယ်တော့လဲ?"), toggle "TSP မေးခွန်း", range "KP ၁–၂၄၉"/"KP ၁–၂၁၉၃", ဆန္ဒနက္ခတ် number default 1 (validated), submit "ဟူးရားဇာတာတွက်မည်".
[ ] Result for number 1: header "ဟူးရားနံပါတ် · 1", chip "လဂ် မိဿ 00° 00′", chart title "ဟူးရားဇာတာ", NO transit chart, CTA "ဟူးရားဇာတာအဟောများကြည့်ရန်".
[ ] Readings page: select "အဟောအမျိုးအစားရွေးရန်" with the 13 topics in order; card anatomy (sub-heading, "အဟော" box with 1–3 paragraphs, collapsible "ဇာတာသုံးသပ်ချက် ›", button "▣ ဤအဟောကို Ebook ထုတ်ရန်"); topic 3 has the 4 sub-sections of §13.2.
[ ] Text selection is deterministic: same chart id → same paragraphs; golden chart snapshot test for topic 3.
[ ] Every reasoning bullet cites cusp/house/planet ids actually present in the chart (property test).
[ ] Ebook: bottom card with 🎨 colour swatches (persisted) and "▣ မူလဇာတာ ဟောစာတမ်းထုတ်ရန်"; print stylesheet produces A5 with cover, TOC, charts, tables, dasha, all topics; Burmese fonts embedded; entitlement lock when not premium.
[ ] **Run 5 (replaces the 20–30 question list)**: horary question bank has **260** questions in 17 categories (§9.8), validation test green; `#horary-questions` page shows "ဟူးရားမေးခွန်းများ", "မေးခွန်း 260 ခု", search "မေးခွန်းကို ရိုက်ရှာပါ" (typing filters live; no-match "မေးခွန်း မတွေ့ပါ။"), eight observed categories first, house badges (green support/red obstruct); picking returns to the form with the question shown.
[ ] **TSP semantics**: toggle on ⇒ range select + ဆန္ဒနက္ခတ် number enabled and used (asc = start of sub row); off ⇒ clock ascendant and no number line. File icon opens the horary saved list.
[ ] Result: header "ဟူးရားနံပါတ် · N", note "ဟူးရားဇာတာတွင် သီးခြားကောဇာဇာတာ မပြပါ။" instead of the transit card, question card with badges.
[ ] Horary readings (§13.6): "ဟူးရားဇာတာအဟောများ"; VerdictCard with "အဟော" paragraph + chip; collapsible "ဇာတာသုံးသပ်ချက်" with numbered steps beginning "၁။ မေးခွန်းဟာ တကယ်စိတ်ထဲက မေးတာလား။" then houses, cusp sub-lord, verdict, timing; deterministic text; golden verdict `mixed` for `job-001`.
[ ] Natal readings header line "{name} · အဟောခေါင်းစဉ်ကိုရွေး၍ အဟောနှင့် ဇာတာသုံးသပ်ချက်ကို ဖတ်ပါ။"; 13 topic ids as §9.10, each with 3–5 sections in `kp-topics.json`.
[ ] Ebook: natal "KP မူလဇာတာ ဟောစာတမ်း Ebook" and horary "KP ဟူးရားဇာတာ ဟောစာတမ်း Ebook" blocks, 8 cover swatches (radio group, persisted), buttons "▣ မူလဇာတာ ဟောစာတမ်းထုတ်ရန်" / "▣ ဟူးရားဇာတာ ဟောစာတမ်းထုတ်ရန်", per-topic "▣ ဤအဟောကို Ebook ထုတ်ရန်"; `buildEbook` tests of §13.4 (cover colour, TOC of 13, no `<script>`, per-topic = 1 topic, entitlement guard).
[ ] Clean-room: `tests/fixtures/no-copy-blocklist.txt` check passes for all reading and question texts.
```

## §29.P7 — Supabase: auth, profile, wallet, plans, entitlements, trial, notifications
```
PHASE P7. Read @docs/PROMPT.md §23, §24, §25, §28 completely. Implement accounts and the money model.
Create: supabase/{schema,policies,functions,seed}.sql, supabase/edge/{telegram-webhook,payments-webhook,tarot-reading,sign-book-url}.ts (stubs for the last two),
src/services/{supabase,auth,wallet,entitlements,notifications,trial}.js, src/screens/{profile,plans,notifications}.js, src/ui/{PlanCard,Paywall,PremiumLine,BalancePill,BellButton}.js, public/data/plans.json (feature matrix of §24.2),
tests/ui-plans.test.mjs, tests/sql/*.sql (pgTAP or plain SQL asserts).
Acceptance:
[ ] Sign-up with only email + password (placeholder "အနည်းဆုံး ၆ လုံး", min 6), button "Account ဖန်တီးမည်" → "ခဏစောင့်ပါ…"; display name = email prefix; no email verification.
[ ] Profile signed-out and signed-in match §25 exactly (labels, order, destructive "Account ကို အပြီးဖျက်မည်" with typed confirmation).
[ ] Plans: header "အစီအစဉ်များနှင့် ငွေဖြည့်ရန်", wallet chip, the two rows, 6 tabs, PlanCards from plans.json with ticks/crosses exactly as §24.2; free Trisakka shows "၀ ကျပ် / တစ်လ" and "✓ လက်ရှိအသုံးပြုနေသော Plan".
[ ] Top-up modal: title "ငွေပမာဏရိုက်ထည့်ရန်", field "ငွေပမာဏ (ကျပ်)" placeholder 10000, button "ဝယ်ယူမည်"; min 1000.
[ ] Trial: TRIAL_HOURS=72 → row label "🎁 ၃ ရက်အစမ်းသုံးရယူရန် ›"; with TRIAL_HOURS=1 → "၁ နာရီ". Tapping calls start_trial_checkout and opens https://t.me/{{TELEGRAM_BOT_USERNAME}}?start=checkout_<uuid>. No countdown anywhere.
[ ] SQL tests: a user cannot UPDATE wallets/entitlements; grant_trial twice with the same phone_hash fails; token expires after 15 min; credit_wallet is not callable by authenticated; consume_wallet cannot overdraw; RLS blocks reading another user's charts.
[ ] Entitlement '*' premium (trial) unlocks every module's PremiumLine; expiry silently reverts (test with a clock mock).
[ ] Notifications: signed-out card "အသိပေးချက်များ ကြည့်ရန် Account ဝင်ပါ။"; signed-in list with unread dots, "↻ ပြန်ဖတ်ရန်", bell badge.
[ ] **Key screen** (flag `features.redeemKeys`): `#key` shows "🔑 KP Standard / Premium Key", input placeholder `{{KEY_PREFIX}}-STANDARD-KP-…`, button "✓ Key ဖြည့်မည်"; valid key ⇒ banner "✓ KP Plan ကို ဤအကောင့်တွင် အသုံးပြုနိုင်ပါပြီ။" with a crown and the link "💎 Plans များကြည့်ရန်"; SQL tests: unknown key, reused key, key bound to another email, key with `bound_email = auth.email()` succeeds, hash-only storage; flag off ⇒ route and sub-nav item gone.
[ ] `charts` table has `module` (kp-natal|kp-horary|trisakka|msann), `updated_at`, `deleted_at`; RLS own rows only; `access_keys.bound_email` exists.
```

## §29.P8 — Numerology
```
PHASE P8. Read @docs/PROMPT.md §14, §26.10, §9.5, §26.12 (numerology golden). Build the module.
Create: src/engine/numerology.js, src/screens/numerology.js, public/data/numerology.{my,en}.json (own-written readings), tests/engine-numerology.test.mjs.
Signatures: reduce(n,keepMasters), loShuRows(counts), numerologyCalc({dob,name,forecastYear,system}): NumerologyResult, buildSections(result): Section[]
Acceptance (unit):
[ ] Golden 15/08/1991 "JOHN SMITH" 2027 → exactly the JSON of §9.5 (grid rows ["","","99"] / ["","5","8"] / ["111","",""], life path 7, expression 8, soul urge 6, personality 11, personal year 7, pinnacles 5/8/4/1 until 29/38/47, arrows present ["1-5-9"]).
[ ] Planes counts mental 2 / emotional 2 / physical 3. loShuRows layout is [[3,6,9],[2,5,8],[1,4,7]].
[ ] UI: chips 1–9; headline/description; card "▦ တွက်ချက်ရန် အချက်အလက်"; paywall strip with 500 ကျပ် or green premium banner; button "✦ ဂဏန်းဇာတာတွက်မည်" → "✦ တွက်ချက်နေပါသည်…"; sub-nav "▦ တွက်ရန်"/"💳 Plans".
[ ] Result: "← အသစ်ပြန်တွက်ရန်", counter "{i} / {total}" in Burmese digits where total === sections.length; nav row "ဟောစာတမ်းများ"; swipe + keyboard; Lo Shu card rows 3 6 9 / 2 5 8 / 1 4 7 with repeated digits and highlighted present digits; arrows "ပြတ်သားမှုမြှား (၁၅၉)" for the golden input.
[ ] Pay-per-use: non-premium press → confirm → consume_wallet(500); insufficient funds shows the top-up link.
```

## §29.P9 — Trisakka, Vargas, dignity, strengths, yogas
```
PHASE P9. Read @docs/PROMPT.md §15, §17, §26.13, §26.14, §26.16, §26.0. Build Trisakka and Vargas, all heavy work in the worker.
Create: src/engine/{vargas,dignity,shadbala,yogas}.js, public/data/{vargas,yogas}.json, src/screens/trisakka/*.js, src/screens/vargas.js, tests/engine-vargas.test.mjs, tests/engine-yogas.test.mjs.
Acceptance:
[ ] vargaPosition passes the golden D9/D10/D60/D2 values of §26.12 and the property tests of §26.16 (0 ≤ degInVarga < 30; D1 equals main chart).
[ ] Trisakka form (name, ကျား/မ, date, time, city, "တြိစက္ကဇာတာတွက်မည်", "📂 သိမ်းထားသော တြိစက္ကဇာတာများ (N)"); 5 result tabs in the observed order; tab 1 has ရာသီစက် (D1), ဘာဝစက် with KP/South Indian toggle, နဝင်းစက် (D9), "📘 တြိစက္က Ebook ထုတ်မည်".
[ ] Tab 3 table columns ဂြိုဟ် | ရာသီ/အံသာ | ဘာဝ | နဝင်း | နက္ခတ် | ဂုဏ်အဆင့် with dignity values (သာမန်/အိမ်ရှင်/ဥစ္စ/နိစ); tab 4 "ဝိံသောတ္တရီ ဒသာစနစ်" columns မဟာဒသာ/ဒသာအစ/ဒသာအဆုံး with 9 rows.
[ ] Yogas: ≥ 30 predicates with tests; golden chart reports Gajakesari = true (Jupiter in Aries is the 7th sign from the Moon in Libra, a kendra) and Budhaditya = true (Sun and Mercury both in Sagittarius).
[ ] Vargas page: form labels/ayanamsa options; result sub-tabs ဇာတာခွင်/ဝဂ္ဂအဟော/ဝဂ္ဂအင်အား/တွက်နည်း; 20 chips in the observed order; planet table columns; strength table columns "ဂြိုဟ် | ရမှတ် | အားနှုန်း % | အဆင့်အတန်း | အကျိုးပေး"; title "ဝဂ္ဂဇာတာအား — ဗင်သောပကအား ၂၀ မှတ်".
[ ] No tab takes > 1.5 s to show first content; the UI thread keeps ticking (responsiveness test); partial rendering of vargas.
[ ] **Run 5**: the Trisakka saved list "📂 သိမ်းထားသော တြိစက္ကဇာတာများ (N)" shows rows "D/M/YYYY" and "D/M/YYYY · HH:MM" with ×; clicking fills the form **without calculating**; entries persist across sessions (the reference lost them). The "ယုဂ် & အဟောအပြည့်အစုံ" tab computes in the worker, shows a skeleton and never hangs > 5 s (the reference hung > 80 s).
```

## §29.P10 — M-Sann and Myanmar calendar
```
PHASE P10. Read @docs/PROMPT.md §16, §26.15, §26.17, §26.0. Build #msann.
Create: src/engine/{myanmar-calendar,msann}.js, public/data/{msann.rules.json,msann.my.json}, src/screens/msann/{index,sann,angavijja,calendar,mahakala,saved}.js, tests/engine-msann.test.mjs.
Acceptance:
[ ] Tabs ဆန်းတွက်ရိုး · အင်္ဂဝိဇ္ဇာ · ပြက္ခဒိန် · မဟာကာလကြီး · သိမ်းထားသောဇာတာ (N) · Plans; header "M-Sann (မြန်မာ့ရိုးရာ)".
[ ] Sann tab: inputs exactly as §16.1; result shows the 7 mahabote digits (r=6 test), "သက်ရောက်: ၆", then the 6 reading sections in order, the 3×3 အဌလဂ်ခွင် with caption "{weekday}သားသမီးများ၏အဌလဂ်ခွင်"; auto-saves; saved tab count updates.
[ ] NO raw HTML ever appears: a test renders every reading and asserts the DOM text contains no "<" or "DOCTYPE"; a sanitizer test strips <script>/<style>.
[ ] Angavijja renders a 5×7 digit table (digits 0–6). Mahakala renders table + "{weekday}(စတုတ္ထအခါ)" footer + reading for each of the 7 question types.
[ ] Calendar: toMyanmar(2026,12,2) → ME 1388 နတ်တော်; header line format "မြန်မာသက္ကရာဇ်: ၁၃၈၈ ခုနှစ် · နတ်တော်လပိုင်း"; month grid; Thingyan block lists the 5 labelled dates; akya ∈ April 13–17 for 1990–2040.
[ ] Every calculation runs in the worker, completes < 1 s, 10-s watchdog shows a retry card (simulate a hung task).
[ ] **Run 5**: saved M-Sann tab "သိမ်းထားသောဇာတာ (N)" lists cards (bold name-or-date title, subline "D/M/YYYY · {weekday}", click opens the result, × deletes) from the shared `charts-repo`.
```

## §29.P11 — Muhurat
```
PHASE P11. Read @docs/PROMPT.md §18, §26.11, §26.0. Build #muhurat natively.
Create: src/engine/{panchang,muhurta}.js, public/data/{muhurta-ceremonies,muhurta-names}.json, src/screens/muhurat/{index,plan-gate,summary,tables,ceremony,specials}.js, tests/engine-panchang.test.mjs.
Acceptance:
[ ] Plan gate first, then tool; header card with "📍 Yangon, Myanmar ▾", date, time; buttons "📅 တွက်ချက်မည်", "ယနေ့", "အသုံးပြုနည်း" (help modal), "Plans".
[ ] 22 chips in the observed order (9 views, 10 ceremonies, 3 specials).
[ ] Summary cards (purple/brown/blue headers) with all fields of §18.4; sunrise/noon/sunset for Yangon 2026-12-02 within ±2 min of 06:19 / 11:55 / 17:31.
[ ] ဟိုရာ 24 rows; ချိုဃဒိယာ 16 rows with names လာဘ အမရိတ ကာလ သုဘ ရောဂ ဥဒွေဂ စလ and ✓/×; ဒိုဃဋီ 30 rows; ရာဟုကာလ 7-day table; ပဉ္စက message "✓ ဤအချိန်တွင် ပဉ္စက မရှိပါ" when none; ဘဒြာ; လဂ်ဇယား 12 rows.
[ ] Rahu/Yamaganda/Gulika part numbers per weekday match §26.11 (unit tests); hora order and choghadiya sequences tested for all 7 weekdays; tithi/karana/yoga indices tested on the golden chart's date (assert computed numbers against Swiss values, tolerance by index).
[ ] Ceremony tabs evaluate the selected time and render rows အဖြေ / အသေးစိတ် / နက္ခတ်/ပါဒ / တိထိ/နေ့ / အဘိဇိတ် / ရာဟုကာလ (ရှောင်); verdict strings "✓ …" or "△ ဤအချိန် မကိုက်ညီပါ — …"; specials show "— ရွေးထားသောအချိန်တွင် မကျရောက်ပါ" when not matching; ခွဲမွေးချိန်း shows note + warning + button "📅 ရွေးထားသော ချိန်းဆိုချိန်ကို ကြည့်ရန်".
```

## §29.P12 — Tarot with static fallback
```
PHASE P12. Read @docs/PROMPT.md §19. Build #tarot.
Create: src/screens/tarot.js (+ src/screens/tarot/{wheel,shuffle,reading}.js), src/engine/tarot.js, public/data/{tarot,tarot-spreads}.json (78 cards own-written text), public/img/tarot/* (placeholder card backs + faces), supabase/edge/tarot-reading.ts, tests/engine-tarot.test.mjs, tests/ui-tarot.test.mjs.
Acceptance:
[ ] Header "တားရော့" + "Rider–Waite–Smith · ကတ် ၇၈ ချပ်"; 5 spread tabs in order; question textareas with the observed placeholders; actions ဖတ်နည်းများ / ပြန်မွှေမည် / ကတ်အသစ်ရွေးရန် / အဟောဖတ်ရန် / ပြန်စမ်းရန်.
[ ] Flow: shuffle caption "ကတ်များ မွှေနေပါသည်…" → 78-card two-ring rotating wheel with caption "နောက်ထပ် {n} ကတ် ရွေးပါ။" counting down → "ကတ်ရွေးပြီးပါပြီ။" + "အဟောဖတ်ရန်" → cards flip → "တားရော့အဟော" with "အဟော ရေးနေပါသည်…" while loading.
[ ] 3-card headings "၁။ အတိတ်ကာလ", "၂။ ပစ္စုပ္ပန်ကာလ", "၃။ အနာဂတ်ကာလ"; closing "ဇာတာတစ်ခုလုံး၏ အနှစ်ချုပ်နှင့် အကြံပြုချက်" + disclaimer + blessing; 12-card spread works; cards cannot be picked twice.
[ ] Remedy spread: textarea → "ယတြာနှင့် အဆောင်ကတ် ကြည့်မည်" → "အဆောင်တားရော့ကတ် — …" + "ဆောင်ရွက်ရမည့် ယတြာ" list + "ပြဿနာအသစ်မေးရန်"; charm card PNG download.
[ ] AI fallback: with the endpoint mocked to HTTP 503 {code:'AI_UNAVAILABLE'} the UI shows the full static reading, no error toast, no console error, result.source==='static'; with 200 it renders AI sections; both pass the structure validator; timeout 12 s honoured.
[ ] Shuffle uses crypto.getRandomValues (test by stubbing); deck always 78 unique ids; reduced-motion disables animations.
[ ] **Run 5**: question spread — textarea "သိချင်တဲ့အကြောင်း" → shuffle → caption "နောက်ထပ် 1 ကတ် ရွေးပါ။" → 78 deck buttons with `aria-label="ကတ် N ရွေးရန်"` → "တားရော့အဟော" showing question, card image + name, 1 paragraph; buttons "ကတ်အသစ်ရွေးရန်" and "ဖတ်နည်းများ".
[ ] 12-card spread: picked cards appear face-up in a 4-column grid with a blank slot for the next pick; result lists "လ 1 · {card} ({Burmese meaning})" … "လ 12 · …" with one paragraph per month; AI failure (503) ⇒ static fallback labelled with the source chip.
```

## §29.P13 — Sarodaya
```
PHASE P13. Read @docs/PROMPT.md §20, §26.17. Build #sarodaya natively (no iframe).
Create: src/screens/sarodaya.js, src/engine/sarodaya.js, public/data/sarodaya.rules.json, tests/engine-sarodaya.test.mjs.
Acceptance:
[ ] Title "နာမသရ ၈ ပါး တွက်ချက်ရန်"; groups "နာမည်အသံနှင့် အက္ခရာ" and "မွေးဇာတာမှ လတည်နေရာ" with the exact labels; selects are POPULATED (8 vowel sounds; consonants; 12 signs) — a test fails if any select has 0 options.
[ ] letterValue: ဆ=2, ရ=2, ဒ=3, ဂ=3 → sum 10; input "၂ ၂ ၃ ၃" parses (Burmese and Latin digits); "စာအုပ်နမူနာ" fills a sample; "နာမသရ တွက်မည်" renders the 8-card result and the verdict; empty state text "အချက်အလက်ထည့်ပြီး တွက်ချက်ပါ။"; footer citation line.
[ ] Validation: ° 0–29, ′ 0–59 with inline errors.
```

## §29.P14 — Books, reader, courses
```
PHASE P14. Read @docs/PROMPT.md §21, §22. Build #books, the PDF reader and #courses.
Create: src/screens/{books,reader,courses}.js, src/services/books-repo.js, src/ui/{BookCard,PdfReader,CourseCard}.js, public/data/{books,courses}.json (seed ≥ 8 books, 8 myanmar + 4 KP courses with the observed prices as sample values), public/sample/*.pdf (3 generated PDFs), tests/ui-books.test.mjs.
Acceptance:
[ ] Books: title "{{APP_NAME}} ဗေဒင်စာအုပ်များ", search "စာအုပ်အမည်ရှာရန်", chips အားလုံး/KP/သင်တန်းမူ/အခြားကျမ်းများ; card = lazy cover, title, description, "PDF • {n} pages • {n} MB • မြန်မာ", price "{n} ကျပ်" or "အခမဲ့", buttons "ဖတ်မည်" + "Download".
[ ] Reader: full-screen dialog, title + "×" (aria "ပိတ်ရန်"), toolbar "ရှေ့စာမျက်နှာ"/"1 / N"/"နောက်စာမျက်နှာ", PDF.js canvas, first page visible < 1.5 s, last page remembered; paid book shows preview then purchase wall.
[ ] Courses: tabs မြန်မာ့ရိုးရာ / KP နက္ခတ်; numbered cards "01 …" with level + › and group outline colour; tapping opens a modal (description, fee, prerequisite) with "သင်တန်းတက်မယ် ↗" external link; KP tab shows 4 courses, Myanmar tab 8 levels with the ebook note line.
```

## §29.P15 — PWA, accessibility, performance, e2e, deploy, polish
```
PHASE P15. Read @docs/PROMPT.md §28.6, §30. Harden and ship.
Create: public/{manifest.webmanifest,sw.js}, .github/workflows/deploy-pages.yml, tests/e2e/{smoke,kp,numerology,plans}.spec.mjs, docs/QA.md.
Acceptance:
[ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, PWA installable; initial JS ≤ 120 KB gzip; engine/pdf/qr/tarot chunks lazy.
[ ] Offline: after one visit the shell + KP calculation work with the network off.
[ ] Playwright e2e: golden KP chart end-to-end (form → result → 12 tabs → readings → Ebook dialog), numerology golden, plans/trial flow with mocked webhook, tarot 503 fallback, M-Sann no-raw-HTML.
[ ] axe-core reports 0 serious/critical issues on Home, KP result, Plans, Profile; all interactive targets ≥ 44px; reduced-motion respected.
[ ] No console errors/warnings in any e2e; Content-Security-Policy meta restricts scripts to self + wasm; no user text rendered through innerHTML (grep test).
[ ] GitHub Pages workflow green; hash routes work from a sub-path; README documents setup, env, Supabase, Telegram bot, licences (AGPL) and the clean-room statement.
```


---

# PART VII — CROSS-CUTTING RULES, REFERENCE DEFECTS, LEDGER

## §30.1 Reference defects that our build must NOT reproduce [OBSERVED]
| # | Observed in the reference | Required behaviour in our build | Where tested |
|---|---|---|---|
| 1 | M-Sann results shown as **raw HTML source text** (`<!DOCTYPE html><style>…`) | Readings are structured data rendered by components; any rich text goes through an allow-list sanitizer | P10 no-raw-HTML test |
| 2 | M-Sann calculations **hung** | All calculations in a worker, 10 s watchdog, retry card | §26.0, P10 |
| 3 | Trisakka **ဝဂ္ဂစက်များ** and **ယုဂ်** tabs hung (> 60 s) | Worker + incremental render, first content < 1.5 s | P9 |
| 4 | **Sarodaya selects empty**, no result | Selects populated from rules JSON, result computed, tests forbid empty selects | P13 |
| 5 | **Vargas positions inconsistent**, houses showing `00°00′` | Validated formulas, property tests, D1 = main chart | §17.3, §26.16, P9 |
| 6 | **Tarot AI readings** returned HTTP 503 `AI_UNAVAILABLE` (static text appeared) | Documented AI endpoint with 12-s timeout and a **static fallback** that is fully written content | §19.4, P12 |
| 7 | Typed hashes ignored (stays on `#home`) | Real hash router | P1 |
| 8 | KP result took 15–25 s; numerology ~15 s | Worker, < 1.5 s; keep captions for ≥ 400–600 ms | §11.4, §26.0 |
| 9 | Trial row/bot text says 1 hour while the trial lasts 72 h | One `TRIAL_HOURS` source; all strings generated | §24.4 |
| 10 | Teacher's name hard-coded in Vargas banner / tutorial title | Placeholders `{{APP_NAME}}` | §17 |
| 11 | PDF reader loaded for ~15 s | Range requests, first page < 1.5 s | §21, P14 |
| 12 | Saved Trisakka charts disappeared between sessions | IndexedDB first + Supabase sync, tombstone deletes | §11.5 |
| 13 | Sarodaya tile and screen stayed Burmese in English mode | Every `my.json` key has an English value (test) | §8.2b |
| 14 | Trisakka "ယုဂ် & အဟောအပြည့်အစုံ" hung > 80 s; 12-card AI reading returned 503 | Worker + skeleton + 5 s budget; static fallback | §15, §19.4 |
| 15 | Promo modal blocks all clicks with no keyboard way out | Esc, close link, focus trap, configurable interval | §10.2 |

## §30.2 Loading / empty / error catalogue (every screen must implement all three)
- **Loading**: circular 44px indigo `Spinner` with bold caption + dim sub-line; list loads use **"…ဖတ်နေပါသည်…"**; KP calc **"Swiss Ephemeris ဖြင့် ဇာတာတွက်နေပါသည်…"** + name; numerology button **"✦ တွက်ချက်နေပါသည်…"**; tarot **"ကတ်များ မွှေနေပါသည်…"** and **"အဟော ရေးနေပါသည်…"**; sign-up **"ခဏစောင့်ပါ…"**; skeleton shimmer for covers.
- **Empty**: notifications signed-out (§23); saved charts "သိမ်းထားသော ဇာတာမရှိသေးပါ။"; finder "ရွေးထားသော ဂြိုဟ်အတွက် ပြောင်းလဲမှု မရှိပါ။"; aspects "ရှုထောင့်မတွေ့ပါ။"; Sarodaya "အချက်အလက်ထည့်ပြီး တွက်ချက်ပါ။"; books no match "စာအုပ် မတွေ့ပါ။"; location "မတွေ့ပါ။ …".
- **Error**: card with title "တစ်ခုခု မှားယွင်းနေပါသည်", reason, buttons **"ပြန်ကြိုးစားမည်"** / **"နောက်သို့"**; network errors → toast; engine timeout §26.0; auth errors mapped to Burmese messages.

## §30.3 Accessibility
Landmarks (`header`, `main`, `nav`), one `h1` per screen, roving tabindex for `TabStrip` (arrow keys, `aria-selected`, `role="tablist"`), modal focus trap and return focus, `aria-live="polite"` for toasts and loading captions, colour never the only signal, contrast ≥ 4.5:1 (tokens checked in a test), touch targets ≥ 44px, `lang="my"` on Burmese runs, forms with explicit labels and `aria-invalid`, SVG charts with text alternative.

## §30.4 Performance and storage
Code-split per screen; engine/pdf/qr/tarot lazy; images WebP/AVIF with width/height; fonts `font-display:swap`, Burmese font subset to Myanmar + Latin; JSON data lazily fetched and cached; IndexedDB for charts (`kpc-db`), `localStorage` only for small settings; memoize `lordsAt` tables.

## §30.5 Security and privacy
RLS + RPC only; no secrets in the client; CSP meta; sanitize any rich text; escape all user strings; rate-limit Edge Functions; phone numbers hashed with a salt and never logged; account deletion removes all rows; birth data stays on-device unless the user is signed in (then `charts` rows, user-owned); a Privacy page in Profile → About (own text).

## §30.6 Testing strategy
`node --test` for engine and data (golden fixtures are the contract — never edit a fixture to make a test pass without recording why in `DECISIONS.md`); jsdom/Playwright for UI; Playwright e2e on a built preview; SQL tests for RLS and RPCs; `npm test` runs engine + UI + i18n parity + token lint; CI on every push.

## §30.7 Definition of done
Checklist passes · no `console.error` · lint/format clean · docs updated (`DECISIONS.md` for every **[DESIGNED]**/**[PENDING OBSERVATION]** choice) · no copied code/text/assets · AGPL files present.

## §31 Observation ledger (what is observed vs designed vs pending)
**[OBSERVED] (verified on the live reference, premium session)**: home, tiles, nav, welcome modal, palette, ~320–340px column; KP entry (natal/horary), city picker, calculating, all 12 result tabs and their controls/labels/columns, 13 reading topics and card anatomy, Ebook export UI; numerology form + result structure (30 sections for the test DOB) and Lo Shu layout; Trisakka form/tabs/tables (dignity table, dasha table), Vargas form/result structure/20 chips/strength table/method title; M-Sann form fields and result section names, angavijja table shape, calendar line and Thingyan block, mahakala footer; Muhurta 22 tabs and tab contents; Tarot spreads, flow, wheel, card naming, reading headings, remedy flow; Sarodaya form (labels, placeholder, example); Books card/reader; Courses tabs, 4 KP courses with prices, 8 Myanmar levels; Plans rows/tabs/matrices; top-up modal; sign-up/profile; notifications; trial flow (72 h, Telegram bot, one per phone). **Run 5**: horary form (question picker, 260 questions, TSP = number-based horary, range select, MM = Myanmar chart labels), horary result and readings structure (verdict, rationale steps), Vedic/Western aspect tabs and legend, ကံလဂ် (Fortuna) 5 cells, natal readings header and 13 topic names with sub-heading anatomy, Ebook blocks with cover colour, tarot question spread and 12-month spread, full EN/MM label map and persisted language, promo modal behaviour, saved-chart lists for KP/Trisakka/M-Sann, and the Key screen.
**[DESIGNED] (own decisions)**: all rule tables not observed (significator methods 2–7, ceremony rules, yoga set, shadbala simplifications, varga tables rows marked [verify], mahabote/angavijja/mahakala rule tables, sarodaya vowel mapping), East/Bengali geometry, AI endpoint contract, payment instruction card, redeem-key backend, all long-form texts and the 260 question texts, horary categories 9–17 and the verdict scoring (§26.9b), Trisakka ယုဂ် content, theme token values.
**[PENDING OBSERVATION] — leave these spots in place and fill them when new facts arrive**:
<!-- PENDING-OBS:short-planet-names --> exact Burmese short names for Saturn/Jupiter/Venus in tables (§8.2)
<!-- PENDING-OBS:plan-prices --> real plan prices per duration (§24.1)
<!-- RESOLVED (Run 5): tsp — TSP = number-based horary + range select; MM = Myanmar chart labels (§11.1/§11.2). Key screen = optional redeem-code feature (§24.6). Horary question list, aspects tabs, Fortuna, readings, tarot question/12-card, promo modal, saved lists, EN label map are now observed. -->
<!-- PENDING-OBS:msann-rules --> true M-Sann rule tables and the derivation of the mahabote remainder (§16)
<!-- PENDING-OBS:sarodaya-rules --> sarodaya vowel list and result rules (§20)
<!-- PENDING-OBS:numerology-order --> exact order of numerology sections 5–12 and the 12 personal-month presentation (§14.3)
<!-- PENDING-OBS:methods --> internal rules of the six non-default significator methods (§12.9, §26.5)
<!-- PENDING-OBS:app-themes --> app-wide theme/settings screen, if any (§25)
<!-- PENDING-OBS:east-bengali --> exact East Indian / Bengali cell order (§27.2)
<!-- PENDING-OBS:trisakka-tab2 --> content of the Trisakka "ယုဂ် & အဟောအပြည့်အစုံ" tab (it hangs on the reference; built from §15 design, in a worker)
<!-- PENDING-OBS:horary-cats --> horary categories after the eighth and the text of the 260 questions (own-written; §9.8)
<!-- PENDING-OBS:late-pass --> none outstanding; the browser passes (Run 1–5) are complete. Append any new observation to observed-facts.md and update the matching spec.

## §32 Final instruction to Cursor
Build phase by phase. After every phase update `DECISIONS.md` (one line per [DESIGNED]/[PENDING OBSERVATION] decision) and keep this document in sync. If a statement here conflicts with the golden fixtures, the fixtures win (they were computed with the same library the app ships). If something is unspecified, choose the simplest correct behaviour, tag it `[DESIGNED]`, and continue. Never copy the reference's code, text or assets.
