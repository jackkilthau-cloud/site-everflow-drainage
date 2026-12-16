import { chromium } from 'playwright';
const base = process.env.BASE || 'http://localhost:4321';
const pages = (process.env.PAGES || '/').split(',');
const widths = (process.env.WIDTHS || '390,768,1024,1440').split(',').map(Number);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const p of pages) for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 844 : 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { localStorage.setItem('ef_quiz', JSON.stringify({ closedAt: Date.now() })); localStorage.setItem('ef_cookies', 'no'); });
  const page = await ctx.newPage();
  await page.goto(base + p, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'); await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); }))); window.scrollTo(0, 0); });
  await page.waitForTimeout(400);
  const name = `qa/screens/${(p === '/' ? 'home' : p.replace(/\//g, '_'))}-${w}.png`;
  await page.screenshot({ path: name, fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(name, 'h=', await page.evaluate(() => document.body.scrollHeight), 'xOverflow=', overflow);
  await ctx.close();
}
await browser.close();
