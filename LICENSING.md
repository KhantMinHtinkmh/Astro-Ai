# Licensing

This application is offered under the **GNU Affero General Public License v3.0** (see `LICENSE`).

The astronomy engine uses [`@swisseph/browser`](https://www.npmjs.com/package/@swisseph/browser), which is derived from the Swiss Ephemeris and is licensed under the AGPL-3.0. Shipping that library means the whole application that links it is offered under the AGPL-3.0 as well. Every person who uses the app over a network can ask for the corresponding source. The Profile → About screen shows a **Source code** link that points at `{{SOURCE_URL}}` from `src/config/brand.js`.

## Commercial alternative

If you do not want to publish your source, do not ship `@swisseph/browser`. Buy a Swiss Ephemeris commercial licence from Astrodienst (https://www.astro.com/swisseph/) and replace `src/engine/ephemeris.js` with a build that uses that licence. Keep this file updated so the choice stays visible.

## What you must keep

- The `LICENSE` text.
- This explanation.
- The third-party notices in `NOTICE`.
- The Source code link in the app.
