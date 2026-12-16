import { chromium } from 'playwright';
const out = '/mnt/project-files/clients/everflow/previews/';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
async function ctx(w, h, dpr = 1) { const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr }); await c.addInitScript(() => { localStorage.setItem('ef_quiz', JSON.stringify({ closedAt: Date.now() })); localStorage.setItem('ef_cookies', 'no'); }); return c; }
let c = await ctx(1440, 900); let p = await c.newPage(); await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await p.screenshot({ path: out + '1-home-desktop-hero.png' });
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); } document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'); await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); }))); window.scrollTo(0, 0); });
await p.evaluate(() => { document.querySelector('header').style.position = 'relative'; });
await p.screenshot({ path: out + '2-home-desktop-full.png', fullPage: true });
await p.locator('#water').scrollIntoViewIfNeeded(); await p.click('.spot[data-spot="perimeter"]'); await p.waitForTimeout(400);
await p.locator('#water').screenshot({ path: out + '4-cutaway-desktop.png' });
await c.close();
c = await ctx(390, 844, 2); p = await c.newPage(); await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await p.screenshot({ path: out + '3-home-phone.png' });
await p.evaluate(() => { localStorage.removeItem('ef_quiz'); }); await p.click('.fixed button[data-quiz]'); await p.waitForTimeout(500);
await p.screenshot({ path: out + '5-quiz-phone.png' });
await c.close(); await b.close();
