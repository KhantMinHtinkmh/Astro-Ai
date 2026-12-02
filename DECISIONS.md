# Decisions

One line per [DESIGNED] or [PENDING OBSERVATION] decision.

- [DESIGNED] The visible product name is Seikta, set only in src/config/brand.js.
- [DESIGNED] KP Old ayanamsa uses Swiss Ephemeris sidereal mode 45 (Krishnamurti_VP291) because the reference's exact KP-Old formula was not published here.
- [DESIGNED] Phone widths at or below 420px use the full width minus 16px padding; wider viewports cap the column at 340px. The plain `min()` rule alone left a 390px phone at 340px, which missed the "fills the phone" check.
- [DESIGNED] Western aspects use the seven planets only. Rahu and Ketu are always opposite, and the golden list is the seven pairs without them. Vedic aspects still include the nodes.
- [DESIGNED] Placidus is treated as failed when |latitude| > 66°, and the chart falls back to Porphyry with a flag, because the checklist requires that fallback at latitude 70 even when the WASM still returns numbers.
- [DESIGNED] Client-side premium gates are a business gate, not DRM. Long readings and paid books are the content that should stay behind the server.
- [PENDING OBSERVATION] Plan prices other than the free Trisakka card are placeholders in `public/data/plans.json` until real prices are supplied.
- [PENDING OBSERVATION] Burmese short names for Saturn, Jupiter and Venus in tables use စနေ, ပူး and ကြာ until Kxant confirms the spelling.
- [PENDING OBSERVATION] Significator methods other than four-step follow the designed rules in the prompt and are marked in `significator-methods.json`.
- [PENDING OBSERVATION] M-Sann and Sarodaya rule tables are designed (`verified: false`) until a teacher checks them.
- [DESIGNED] 2 Dec 2026 is Tazaungmon 23 in the published Myanmar calendar (Nadaw starts 10 Dec 2026). The worked examples 2012-03-23 = Tagu 1 and 2012-08-02 = Waso 15 match. The reference screen's Nadaw label for 2 Dec is not followed.
- [DESIGNED] Planet-label collision uses an order-preserving gap so labels do not cross. The iterative push in the sketch can swap neighbours inside a tight cluster.
- [PENDING OBSERVATION] East Indian and Bengali cell order follows the geometry in §27 until a screenshot says otherwise.
- [PENDING OBSERVATION] There is no separate app-wide theme screen; the four chart themes recolour the chart card only.
