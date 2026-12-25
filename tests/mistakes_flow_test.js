const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 390, height: 780 } });
  const errs=[]; p.on('pageerror', e => errs.push(e.message));
  const base='file:///home/claude/geo_app/www/index.html';
  await p.goto(base+'#/topic/g8-2/test'); await p.waitForTimeout(150);
  await p.click('text=Testni boshlash');
  for (let i=0;i<3;i++){ await p.locator('.opt').nth(3).click(); await p.click('#next'); }
  console.log('wrong-run:', (await p.textContent('.result')).replace(/\s+/g,' ').slice(0,40));
  await p.reload(); await p.waitForTimeout(150);
  await p.goto(base+'#/topic/g8-2/test'); await p.waitForTimeout(150);
  console.log('has wrong button:', await p.locator('text=Xatolar ustida ishlash').count());
  await p.click('text=Xatolar ustida ishlash'); await p.waitForTimeout(80);
  for (let i=0;i<3;i++){ await p.locator('.opt').nth(0).click(); await p.click('#next'); }
  console.log('retry-run:', (await p.textContent('.result')).replace(/\s+/g,' ').slice(0,80));
  await p.goto(base+'#/topic/g8-2/test'); await p.waitForTimeout(150);
  console.log('wrong button after fix:', await p.locator('text=Xatolar ustida ishlash').count());
  console.log('errors', errs); await b.close();
})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
