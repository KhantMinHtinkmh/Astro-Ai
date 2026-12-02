export const THEMES = ['classic', 'midnight', 'lavender', 'emerald'];
export const THEME_LABELS = { classic: 'Classic', midnight: 'Midnight', lavender: 'Lavender', emerald: 'Emerald' };

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function luminance([r, g, b]) {
  const f = (c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  const [R, G, B] = [f(r), f(g), f(b)];
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}
export function contrast(hexA, hexB) {
  const L1 = luminance(hexToRgb(hexA));
  const L2 = luminance(hexToRgb(hexB));
  const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (hi + 0.05) / (lo + 0.05);
}
