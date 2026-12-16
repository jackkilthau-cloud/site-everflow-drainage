import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
p.on('console', m => console.log('console', m.type(), m.text()));
p.on('pageerror', e => console.log('pageerror', e.message));
await p.goto('http://localhost:4321/'); await p.waitForTimeout(9500);
console.log(await p.evaluate(() => [document.getElementById('quiz')?.open, localStorage.getItem('ef_quiz')]));
await b.close();
