const MAJORS = [
  ['Fool', 'ခရီးစ'], ['Magician', 'လက်မှု'], ['Priestess', 'တိတ်ဆိတ်'], ['Empress', 'ပြုစု'],
  ['Emperor', 'စည်းကမ်း'], ['Hierophant', 'ဆရာ'], ['Lovers', 'ရွေးချယ်မှု'], ['Chariot', 'မောင်းနှင်'],
  ['Strength', 'စိတ်ဓာတ်'], ['Hermit', 'ဆိတ်ငြိမ်'], ['Wheel', 'လည်ပတ်'], ['Justice', 'မျှတ'],
  ['Hanged', 'ရပ်နား'], ['Death', 'အသွင်ပြောင်း'], ['Temperance', 'ရောစပ်'], ['Devil', 'နှောင်ကြိုး'],
  ['Tower', 'ပြိုကျ'], ['Star', 'မျှော်လင့်ချက်'], ['Moon', 'မသေချာ'], ['Sun', 'ရှင်းလင်း'],
  ['Judgement', 'နိုးထ'], ['World', 'ပြီးမြောက်'],
];
const SUITS = [['Wands', 'တုတ်'], ['Cups', 'ခွက်'], ['Swords', 'ဓား'], ['Pentacles', 'အကြွေ']];
const RANKS = [['Ace', '၁'], ['2', '၂'], ['3', '၃'], ['4', '၄'], ['5', '၅'], ['6', '၆'], ['7', '၇'], ['8', '၈'], ['9', '၉'], ['10', '၁၀'], ['Page', 'စာရေး'], ['Knight', 'မြင်း'], ['Queen', 'မိဖုရား'], ['King', 'ဘုရင်']];

export function deck() {
  const cards = MAJORS.map(([en, my], id) => ({ id, nameEn: en, nameMy: my, suit: 'major' }));
  let id = 22;
  for (const [suitEn, suitMy] of SUITS) {
    for (const [rankEn, rankMy] of RANKS) {
      cards.push({ id, nameEn: `${rankEn} of ${suitEn}`, nameMy: `${suitMy} ${rankMy}`, suit: suitEn.toLowerCase() });
      id += 1;
    }
  }
  return cards;
}

export function shuffleIds() {
  const ids = deck().map((card) => card.id);
  const rand = new Uint32Array(ids.length);
  crypto.getRandomValues(rand);
  return ids.map((cardId, index) => ({ cardId, rand: rand[index] })).sort((a, b) => a.rand - b.rand).map((row) => row.cardId);
}

const OPENINGS = [
  'ဒီကတ်က လက်ရှိလမ်းကို ခေတ္တရပ်ပြီး ပြန်ကြည့်ဖို့ ပြောသည်။',
  'ရှေ့ဆက်မည့် အလုပ်ကို သေးငယ်တဲ့ ခြေလှမ်းတစ်ခုနဲ့ စပါ။',
  'လူတစ်ယောက်၏ စကားကို နားထောင်ပြီးမှ ဆုံးဖြတ်ပါ။',
  'ကိုယ့်လက်ထဲရှိ အရင်းအမြစ်ကို အရင်ရေတွက်ပါ။',
  'စိတ်လှုပ်ရှားမှုကို မှတ်စုလို ရေးချပြီး နောက်မှ ပြန်ဖတ်ပါ။',
];

export function paragraph(card, position) {
  const line = OPENINGS[card.id % OPENINGS.length];
  return `${position} · ${card.nameMy} (${card.nameEn}). ${line}`;
}
