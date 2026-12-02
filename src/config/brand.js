/** Placeholders live only in this file. Replace them before publishing. */
export const BRAND = {
  name: '{{APP_NAME}}',
  version: '{{APP_VERSION}}',
  telegramChannelUrl: '{{TELEGRAM_CHANNEL_URL}}',
  telegramBot: '{{TELEGRAM_BOT_USERNAME}}',
  support: '{{SUPPORT_CONTACT}}',
  sourceUrl: '{{SOURCE_URL}}',
  keyPrefix: '{{KEY_PREFIX}}',
  trialHours: Number(import.meta.env?.VITE_TRIAL_HOURS ?? 72),
};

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
