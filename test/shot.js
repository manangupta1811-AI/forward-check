const puppeteer = require('puppeteer-core');
const wait = ms => new Promise(r=>setTimeout(r,ms));
(async () => {
  const browser = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
    args:['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none']});
  const page = await browser.newPage();
  const errs=[];
  page.on('console', m => { if(m.type()==='error') errs.push(m.text()); });
  page.on('pageerror', e => errs.push('pageerror: '+e.message));
  await page.setViewport({width:1280,height:1000,deviceScaleFactor:1});
  await page.goto('http://127.0.0.1:8123/index.html',{waitUntil:'networkidle0'});
  await wait(400);
  await page.screenshot({path:'shots/01-home.png'});
  await page.click('#sample'); await wait(500);
  await page.screenshot({path:'shots/02-sample.png'});
  const sampleCards = await page.$$eval('#results .card', els => els.map(e=>e.className+' :: '+e.querySelector('h3').textContent));
  const input = await page.$('#file');
  await input.uploadFile('/workspace/forward-check/demo/forward-1.png');
  try { await page.waitForFunction("document.querySelector('#text').value.length>40", {timeout:70000}); }
  catch(e){ errs.push('ocr timeout'); }
  await wait(900);
  const ocrText = await page.$eval('#text', el=>el.value);
  const ocrCards = await page.$$eval('#results .card', els => els.map(e=>e.className+' :: '+e.querySelector('h3').textContent));
  await page.screenshot({path:'shots/03-ocr.png'});
  await page.evaluate(()=>window.scrollTo(0,560)); await wait(300);
  await page.screenshot({path:'shots/04-ocr-scrolled.png'});
  await page.evaluate(()=>document.querySelector('nav.tabs button[data-view="library"]').click()); await wait(400);
  await page.screenshot({path:'shots/05-library.png'});
  await page.evaluate(()=>document.querySelector('nav.tabs button[data-view="about"]').click()); await wait(300);
  await page.screenshot({path:'shots/06-about.png'});
  const m = await browser.newPage();
  await m.setViewport({width:390,height:844,deviceScaleFactor:2});
  await m.goto('http://127.0.0.1:8123/index.html',{waitUntil:'networkidle0'});
  await m.click('#sample'); await wait(500);
  await m.screenshot({path:'shots/07-mobile.png'});
  console.log('SAMPLE CARDS:', JSON.stringify(sampleCards));
  console.log('OCR TEXT:', JSON.stringify(ocrText));
  console.log('OCR CARDS:', JSON.stringify(ocrCards));
  console.log('ERRORS:', JSON.stringify(errs));
  await browser.close();
})();
