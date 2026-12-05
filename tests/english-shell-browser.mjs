import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const b=await chromium.launch({});
try {
for(const width of [1440,390,375,320]) {
 const page=await b.newPage({viewport:{width,height:844},reducedMotion:'reduce'});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message)); page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 const base=process.env.ENGLISH_TEST_BASE || 'http://127.0.0.1:4173/';
 await page.goto(base+'index.html');
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 await page.getByRole('heading',{name:'Course contents',exact:true}).waitFor();
 await page.evaluate(() => document.fonts.ready);
 const homeNav = await page.locator('#homeBar a').evaluateAll(links => links.map(link => {
   const text = document.createRange();
   text.selectNodeContents(link);
   const [rect] = text.getClientRects();
   return { lines: text.getClientRects().length, left: rect.left, right: rect.right };
 }));
 let lastRight = 0;
 for (const item of homeNav) {
   assert.equal(item.lines, 1);
   assert.ok(item.left >= lastRight && item.right <= width, 'Homepage navigation fits without overlap');
   lastRight = item.right;
 }
 assert.equal(await page.locator('a.home-cta').getAttribute('aria-label'),'Start learning');
 assert.match(await page.locator('a.home-cta').getAttribute('href'),/lang=en#guide/);
 const start = page.locator('a.home-cta');
 const learnUrl = new URL(await start.getAttribute('href'), page.url());
 learnUrl.hash = '';
 await Promise.all([
   page.waitForRequest((request) => request.resourceType() === 'fetch' && request.url() === learnUrl.href, {timeout: 3000}),
   start.focus(),
 ]);
 await start.click();
 await page.getByRole('heading',{name:'Explore first, then define'}).waitFor();
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 assert.match(await page.locator('.sidebar-brand').getAttribute('href'),/index\.html\?lang=en$/);
 await page.locator('#searchModalInput').count().then(n=>assert.equal(n,1));
 const open=page.locator('button[aria-label="Search course content"]').first();
 await open.click();
 const search=page.locator('#searchModalInput');
 await search.fill('Eigenvalues');
 await page.locator('.search-result-link[href="#ch7/eigenvalues-eigenvectors"]').click();
 await page.waitForURL(/#ch7\/eigenvalues-eigenvectors$/);
 await page.locator('#searchModal').waitFor({state:'hidden'});
 await page.locator('[data-complete="eigenvalues-eigenvectors"]').click();
 await page.getByText('Completed',{exact:true}).last().waitFor({state:'attached'});
 await page.locator('[data-la-language-switch]').click();
 await page.waitForURL(/lang=zh#ch7\/eigenvalues-eigenvectors$/);
 await page.locator('[data-complete="eigenvalues-eigenvectors"]').waitFor();
 assert.equal(await page.locator('[data-complete="eigenvalues-eigenvectors"]').innerText(),'已掌握');
 assert.deepEqual(errors,[]);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
 await page.goto(base+'index.html');
 assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
 console.log('PASS shell/search/progress/locale',width);
 await page.close();
}
} finally {await b.close();}
