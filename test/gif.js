const puppeteer = require('puppeteer-core');
const wait = ms => new Promise(r=>setTimeout(r,ms));
(async () => {
  const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
    args:['--no-sandbox','--disable-dev-shm-usage']});
  const p = await b.newPage();
  await p.setViewport({width:1080,height:800,deviceScaleFactor:1});
  await p.goto('http://127.0.0.1:8123/index.html',{waitUntil:'networkidle0'});
  await wait(500);
  await p.screenshot({path:'/tmp/g1.png'});
  const input = await p.$('#file');
  await input.uploadFile('/workspace/forward-check/demo/forward-1.png');
  await wait(220); await p.screenshot({path:'/tmp/g2.png'});
  await wait(260); await p.screenshot({path:'/tmp/g3.png'});
  await p.waitForFunction("document.querySelector('#text').value.length>40",{timeout:70000});
  await wait(500);
  await p.screenshot({path:'/tmp/g4.png'});
  await p.evaluate(()=>window.scrollTo(0,420)); await wait(320);
  await p.screenshot({path:'/tmp/g5.png'});
  await p.evaluate(()=>window.scrollTo(0,880)); await wait(320);
  await p.screenshot({path:'/tmp/g6.png'});
  await p.evaluate(()=>{document.querySelector('nav.tabs button[data-view="library"]').click();window.scrollTo(0,0);});
  await wait(400);
  await p.screenshot({path:'/tmp/g7.png'});
  await b.close();
})();
