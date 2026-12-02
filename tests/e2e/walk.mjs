import { chromium } from 'playwright';

const base = process.env.APP_URL || 'http://127.0.0.1:5173/';
const stub = 'ဤစာမျက်နှာကို ပြင်ဆင်နေပါသည်။';
const failures = [];

function check(name, ok, detail = '') {
  const line = `${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`;
  console.log(line);
  if (!ok) failures.push(line);
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', (error) => check('pageerror', false, error.message));

await page.goto(base + '#home', { waitUntil: 'networkidle' });
const later = page.getByRole('button', { name: 'နောက်မှ ကြည့်မည်' });
if (await later.count()) await later.click();
await page.waitForTimeout(200);

check('home tiles', await page.locator('.tile').count() === 10, String(await page.locator('.tile').count()));
check('home has Seikta', (await page.locator('body').innerText()).includes('Seikta'));
check('no placeholder on home', !(await page.locator('body').innerText()).includes(stub));

const routes = [
  ['#numerology', 'ဂဏန်းဇာတာတွက်မည်'],
  ['#sarodaya', 'နာမသရ တွက်မည်'],
  ['#msann', 'တွက်ချက်မည်'],
  ['#muhurat', 'တွက်ချက်မည်'],
  ['#tarot', 'ပြန်မွှေမည်'],
  ['#vargas', 'ဝဂ္ဂစက်'],
  ['#trisakka', 'တြိစက္ကဇာတာတွက်မည်'],
  ['#books', 'စာအုပ်'],
  ['#courses', 'သင်တန်း'],
  ['#plans', 'အစီအစဉ်'],
  ['#profile', 'Source code'],
  ['#notifications', 'အသိပေးချက်'],
  ['#entry', 'ဇာတာတွက်မည်'],
];

for (const [hash, needle] of routes) {
  await page.goto(base + hash, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(250);
  const text = await page.locator('#app').innerText();
  check(hash, text.includes(needle) && !text.includes(stub), text.includes(stub) ? 'placeholder' : (text.includes(needle) ? '' : 'missing label'));
}

await page.goto(base + '#numerology');
await page.locator('form button[type="submit"]').click();
await page.waitForTimeout(200);
check('numerology result', (await page.locator('#app').innerText()).includes('Life path'));

await page.goto(base + '#sarodaya');
await page.getByRole('button', { name: 'စာအုပ်နမူနာ' }).click();
await page.locator('form button[type="submit"]').click();
await page.waitForTimeout(200);
check('sarodaya result', (await page.locator('#app').innerText()).includes('နာမသရ ရလဒ်'));

await page.goto(base + '#msann');
await page.locator('form button[type="submit"]').click();
await page.waitForTimeout(200);
check('msann result', (await page.locator('#app').innerText()).includes('သက်ရောက်'));

await page.goto(base + '#muhurat');
await page.locator('form button[type="submit"]').click();
await page.waitForTimeout(200);
const muh = await page.locator('#app').innerText();
check('muhurat sunrise', /\d{2}:\d{2}/.test(muh));

await page.goto(base + '#tarot');
await page.getByRole('button', { name: 'ပြန်မွှေမည်' }).click();
await page.locator('.tarot-slot').first().click();
await page.waitForTimeout(200);
check('tarot reading', (await page.locator('#app').innerText()).includes('တားရော့အဟော'));

await page.goto(base + '#books');
await page.locator('.book-card').first().waitFor({ timeout: 5000 });
check('books list', await page.locator('.book-card').count() >= 8);

await page.goto(base + '#courses');
await page.locator('.course-card').first().click();
check('course modal', await page.locator('.scrim').count() === 1);

await page.goto(base + '#vargas');
await page.locator('form button[type="submit"]').click();
await page.getByText('D9 နဝင်း').waitFor({ timeout: 20000 });
check('vargas result', (await page.locator('#app').innerText()).includes('D9'));

await page.goto(base + '#trisakka');
await page.locator('form button[type="submit"]').click();
await page.locator('svg').first().waitFor({ timeout: 20000 });
check('trisakka chart', await page.locator('svg').count() > 0);

await page.goto(base + '#entry?golden=1', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => location.hash.startsWith('#result/'), null, { timeout: 20000 });
await page.waitForTimeout(400);
const result = await page.locator('#app').innerText();
check('kp result lagna', result.includes('လဂ်') && result.includes('ကုမ်'));
check('kp result ayanamsa', result.includes('23.760'));
await page.getByRole('tab', { name: 'ဂြိုဟ်', exact: true }).click();
check('kp planets', (await page.locator('#app').innerText()).includes('နေ'));

await page.setViewportSize({ width: 1920, height: 1080 });
await page.goto(base + '#home');
if (await page.getByRole('button', { name: 'နောက်မှ ကြည့်မည်' }).count()) {
  await page.getByRole('button', { name: 'နောက်မှ ကြည့်မည်' }).click();
}
const width = await page.locator('.col').first().evaluate((node) => node.getBoundingClientRect().width);
check('desktop column', width <= 340, String(width));

await browser.close();
if (failures.length) {
  console.log(`\n${failures.length} failed`);
  process.exit(1);
}
console.log('\nall feature checks passed');
