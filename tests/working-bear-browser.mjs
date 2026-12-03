import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
const base=process.env.TEST_URL||'http://127.0.0.1:4180/';
const results=[];
for(const engine of ['chromium','webkit']){
 const browser=await({chromium,webkit}[engine]).launch({headless:true,...engine==='chromium'?{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}:{}});
 try{
  for(const reduced of [false,true])for(const outcome of ['partial','failed','stopped','refresh']){
   const page=await browser.newPage({viewport:{width:1512,height:827},reducedMotion:reduced?'reduce':'no-preference'});
   let release;const gate=new Promise(r=>release=r);const job={id:'bear-job',site:'example.com',requestedUrl:'https://example.com/',stage:0,pagesChecked:0,status:'running',limitations:[]};
   await page.route('**/api/index.php?*',async route=>{
    const action=new URL(route.request().url()).searchParams.get('action');
    if(action==='advance')await gate;
    const status=action==='advance'?(outcome==='failed'?'failed':'partial'):action==='cancel'?'stopped':'running';
    await route.fulfill({json:{token:'test-capability',job:{...job,status,...status==='failed'?{error:'Website unavailable'}:{}}}}).catch(()=>{});
   });
   await page.goto(base);const img=page.locator('.bear-frame img'),frame=page.locator('.bear-frame'),box=page.locator('textarea');
   const idle=reduced?'bear-still.png':'bear.gif',working=reduced?'bear-working-still.png':'bear-working.gif';
   assert.ok((await img.getAttribute('src')).endsWith(idle));const initial=await frame.boundingBox();
   await box.fill('What is an SEO audit?');await box.press('Enter');assert.ok((await img.getAttribute('src')).endsWith(idle));
   await box.fill('Audit Residences at Vantage Point');await box.press('Enter');await page.getByText('Certainly. Can you share the URL (like example.com)?',{exact:true}).waitFor();assert.ok((await img.getAttribute('src')).endsWith(idle));
   await box.fill("sure. It's example.com");await box.press('Enter');await page.locator('.bear-working').waitFor();await img.evaluate(i=>i.decode());
   assert.ok((await img.getAttribute('src')).endsWith(working));assert.match(await page.locator('.agent-status').innerText(),/working/);
   for(const viewport of [{width:1920,height:1080},{width:1512,height:827},{width:1512,height:620},{width:390,height:844},{width:390,height:620}]){
    await page.setViewportSize(viewport);const bounds=await frame.boundingBox();assert.equal(bounds.width,bounds.height);const picture=await img.boundingBox();
    const crop=await frame.evaluate(el=>({radius:getComputedStyle(el).borderRadius,overflow:getComputedStyle(el).overflow}));assert.equal(crop.radius,'50%');assert.equal(crop.overflow,'hidden');
    const dimensions=await img.evaluate(i=>[i.naturalWidth,i.naturalHeight]);assert.deepEqual(dimensions,[560,379]);
    await frame.evaluate(el=>el.classList.remove('bear-working'));assert.deepEqual(await frame.boundingBox(),bounds,'Circular container bounds remain identical during a swap');assert.deepEqual(await img.boundingBox(),picture,'Both images use identical sizing and positioning');await frame.evaluate(el=>el.classList.add('bear-working'));
   }
   await page.setViewportSize({width:1512,height:827});const active=await frame.boundingBox();assert.equal(active.width,initial.width);assert.equal(active.height,initial.height);
   if(!reduced&&outcome==='partial')await page.locator('.agent-header').screenshot({path:`/private/tmp/working-bear-${engine}.png`});
   if(outcome==='stopped'){await page.getByLabel('Stop audit',{exact:true}).click();release();}
   else if(outcome==='refresh'){await page.reload();release();}
   else release();
   await page.waitForFunction(expected=>document.querySelector('.bear-frame img')?.getAttribute('src')?.endsWith(expected),idle);
   assert.equal(await page.locator('.agent-status').innerText(),'Is Ready');
   results.push({engine,reduced,outcome,status:'passed'});await page.close();
  }
 }finally{await browser.close();}
}
console.log(JSON.stringify(results,null,2));
