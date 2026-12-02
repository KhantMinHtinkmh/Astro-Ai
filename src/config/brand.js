/** Placeholders live only in this file. Replace them before publishing. */
export const BRAND = {
  name: 'Seikta',
  version: '1.0.0',
  telegramChannelUrl: 'https://github.com/KhantMinHtinkmh/Astro-Ai',
  telegramBot: 'seikta_bot',
  support: 'hello@example.com',
  sourceUrl: 'https://github.com/KhantMinHtinkmh/Astro-Ai',
  keyPrefix: 'SEIKTA',
  trialHours: Number(import.meta.env?.VITE_TRIAL_HOURS ?? 72),
};

/** Only http(s) addresses may be used as links. */
export function safeHttp(url) {
  try {
    const parsed = new URL(String(url));
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
  } catch { /* ignore */ }
  return 'https://github.com/KhantMinHtinkmh/Astro-Ai';
}

const MY_DIGITS = ['၀', '၁', '၂', '၃', '၄', '၅', '၆', '၇', '၈', '၉'];

export function toMyDigits(value) {
  return String(value).replace(/\d/g, (d) => MY_DIGITS[Number(d)]);
}

/** Every trial sentence is generated from the hour count. */
export function trialLabel(h = BRAND.trialHours, lang = 'my') {
  const hours = Number(h);
  if (hours % 24 === 0) {
    const days = hours / 24;
    return lang === 'my'
      ? `${toMyDigits(days)} ရက်`
      : `${days} day${days > 1 ? 's' : ''}`;
  }
  return lang === 'my'
    ? `${toMyDigits(hours)} နာရီ`
    : `${hours} hour${hours > 1 ? 's' : ''}`;
}
