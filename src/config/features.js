import { BRAND } from './brand.js';

/** Feature flags and promo timing. Channel URL is read from brand.js. */
export const features = {
  redeemKeys: true,
  promo: {
    enabled: true,
    intervalDays: 7,
    get channelUrl() { return BRAND.telegramChannelUrl; },
  },
  numerologyPriceMmk: 500,
  topupMinMmk: 1000,
  trialHours: BRAND.trialHours,
};
