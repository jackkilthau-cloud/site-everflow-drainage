import { chromium } from 'playwright';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const w of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 664 : 900 } });
  await ctx.addInitScript(() => localStorage.setItem('ef_cookies', 'no'));
  const page = await ctx.newPage();
  await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
  await page.waitForSelector('#quiz[open]', { timeout: 12000 });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `qa/screens/popup-${w}.png` });
  await page.click('label.opt >> nth=1'); await page.waitForTimeout(500);
  await page.screenshot({ path: `qa/screens/popup-step2-${w}.png` });
  await page.keyboard.press('Escape');
  await page.locator('#water').scrollIntoViewIfNeeded();
  await page.click('.spot[data-spot="sewer"]'); await page.waitForTimeout(600);
  await page.locator('#water').screenshot({ path: `qa/screens/cutaway-${w}.png` });
  await ctx.close();
}
await browser.close();
