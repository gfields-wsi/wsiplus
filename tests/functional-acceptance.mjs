import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {createHash} from 'node:crypto';

// Independent acceptance checks. Never manufacture PDF bytes for a passing test.
const pw=await import(process.env.PLAYWRIGHT_PATH||'playwright');
const out=resolve('qa');await mkdir(out,{recursive:true});
const stages=['Crawling & Scanning','Reviewing Analytics','Auditing Health UX','Evaluating Content','Inspecting Links & Structure','Assessing Off-Page Authority','Benchmarking'];
const accounts=[['pela','pelacase.com'],['ugmonk','ugmonk.com'],['kaden-kai','kadenandkai.com'],['miik','miik.ca'],['blume','blume.ca'],['black-blocks','blackblocksgame.com']];
let REPORT_URL='';
// Blank valid PDF used ONLY as an intercepted network fixture for transport tests.
// It is never written into public/dist, never presented as the user's report.
function blankTransportFixture(){const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 72 72] /Contents 4 0 R >>','<< /Length 0 >>\nstream\n\nendstream'];let s='%PDF-1.4\n% TEST-ONLY TRANSPORT FIXTURE\n';const offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(Buffer.byteLength(s));s+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`}const xref=Buffer.byteLength(s);s+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;return Buffer.from(s)}
const transportPdf=blankTransportFixture();
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.jpg':'image/jpeg','.gif':'image/gif','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.pdf':'application/pdf'};
const server=createServer(async(req,res)=>{try{let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/wsi-plus\//,'/');if(path==='/session-away.html'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><title>Test-only history target</title><p>History return test</p>');return}if(path.endsWith('/'))path+='index.html';const file=resolve('dist','.'+path);if(!file.startsWith(resolve('dist')+'/'))throw Error('Bad path');res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');res.end(await readFile(file))}catch{res.writeHead(404);res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
const {createServer:createViteServer}=await import('vite');
const lifecycleServer=await createViteServer({configFile:resolve('vite.config.ts'),server:{host:'127.0.0.1',port:0},logLevel:'error'});await lifecycleServer.listen();
const lifecycleOrigin=`http://127.0.0.1:${lifecycleServer.httpServer.address().port}`;
const results={startedAt:new Date().toISOString(),engines:{},pdf:{status:'publication-dependency',url:REPORT_URL,reason:'User authorized wiring the canonical URL before report publication. Transport fixtures cannot verify real report content.'},summary:{passed:0,failed:0,blocked:0}};
let suppliedPdf=await readFile(resolve('public/auditreport.pdf'));
results.pdf={status:'bundled-supplied-pdf',sha256:createHash('sha256').update(suppliedPdf).digest('hex')};
if(process.env.SUPPLIED_PDF_PATH){suppliedPdf=await readFile(process.env.SUPPLIED_PDF_PATH);assert.equal(suppliedPdf.subarray(0,5).toString(),'%PDF-','Supplied file must be a real PDF');results.pdf={status:'pending',source:process.env.SUPPLIED_PDF_PATH,sha256:createHash('sha256').update(suppliedPdf).digest('hex')};}
const hash=b=>createHash('sha256').update(b).digest('hex');
results.productionIndexSha256=hash(await readFile(resolve('dist/index.html')));
results.lifecycleAppSourceSha256=hash(await readFile(resolve('src/App.tsx')));
results.lifecycleAuditSourceSha256=hash(await readFile(resolve('src/audit.ts')));
const tick=()=>new Promise(r=>setTimeout(r,25));
let activeEngineLog;
const progress=p=>p.getByTestId('audit-progress');
const complete=p=>p.getByTestId('audit-complete');
const input=p=>p.getByRole('textbox',{name:'Task WSI+'});
const navSEO=p=>p.locator('nav').getByRole('button',{name:'Conduct SEO Audit',exact:true});
const customerValue=p=>p.getByRole('combobox',{name:'Customer',exact:true,includeHidden:true}).getAttribute('data-value');
const select=async(p,id)=>{const combo=p.getByRole('combobox',{name:'Customer',exact:true,includeHidden:true});if(!await combo.isVisible()){if(await p.locator('.performance.open').count())await p.getByLabel('Close performance',{exact:true}).click();await p.getByLabel('Open navigation',{exact:true}).click()}await combo.click();await p.getByRole('listbox',{name:'Customers',exact:true}).getByRole('option',{name:accounts.find(a=>a[0]===id)[1],exact:true}).click();await tick()};
const submit=async(p,text)=>{await input(p).fill(text);await input(p).press('Enter');await tick()};
async function newPage(browser,{clock=true,viewport={width:1920,height:1080},share='copy',path='/',...options}={}){
 const context=await browser.newContext({viewport,...options});
 context.setDefaultTimeout(8000);context.setDefaultNavigationTimeout(15000);
 await context.addInitScript(({share})=>{
  window.__testNetwork=[];
  window.__pageShowEvents=[];window.addEventListener('pageshow',event=>window.__pageShowEvents.push(event.persisted));
  if(share==='native')Object.defineProperty(navigator,'share',{configurable:true,value:async data=>{window.__shared=data}});
  else if(share==='deferred')Object.defineProperty(navigator,'share',{configurable:true,value:()=>new Promise((resolve,reject)=>{window.__resolveShare=resolve;window.__rejectShare=reject})});
  else if(share==='cancel')Object.defineProperty(navigator,'share',{configurable:true,value:async()=>{throw new DOMException('Cancelled','AbortError')}});
  else Object.defineProperty(navigator,'share',{configurable:true,value:undefined});
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{if(share==='denied')throw Error('Permission denied');window.__copied=text}}});
 },{share});
 const page=await context.newPage();const errors=[],requests=[];
 page.on('pageerror',e=>{errors.push(e.message);activeEngineLog?.errors.push({url:page.url(),message:e.message})});page.on('request',r=>requests.push({url:r.url(),method:r.method(),resource:r.resourceType()}));
 if(clock)await page.clock.install({time:new Date('2026-11-26T12:00:00Z')});
 await page.goto(origin+path);REPORT_URL=new URL('auditreport.pdf',page.url()).href;await page.evaluate(()=>document.fonts.ready);
 if(clock)await page.clock.pauseAt(await page.evaluate(()=>Date.now()+10));
 await tick();return {page,context,errors,requests};
}
async function reset(p){await p.getByRole('button',{name:'Settings',exact:true}).click();await p.getByRole('button',{name:'Reset demo',exact:true}).click();await tick()}
async function stageValues(p){return await progress(p).getByRole('progressbar').evaluateAll(es=>es.map(e=>({label:e.getAttribute('aria-label'),min:Number(e.getAttribute('aria-valuemin')),max:Number(e.getAttribute('aria-valuemax')),now:Number(e.getAttribute('aria-valuenow'))})));}
async function runEngine(name){
 const log={status:'running',version:null,checks:[],errors:[]};results.engines[name]=log;
 activeEngineLog=log;
 let browser;try{browser=await pw[name].launch({headless:true,...(name==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});log.version=browser.version()}catch(e){log.status='blocked';log.reason=String(e);results.summary.blocked++;console.log(`${name}: BLOCKED runtime ${e.message.split('\n')[0]}`);return}
 async function check(label,fn){try{await fn();log.checks.push({name:label,status:'passed'});results.summary.passed++;console.log(`${name}: PASS ${label}`)}catch(e){log.checks.push({name:label,status:'failed',error:String(e),stack:e.stack});results.summary.failed++;console.log(`${name}: FAIL ${label}: ${e.stack}`)}}
 try{
 await check('All six customers, default, approved composition and active controls without onboarding',async()=>{
  const {page:p,context,errors,requests}=await newPage(browser);try{
   assert.equal(await customerValue(p),'pela');
   await p.getByRole('combobox',{name:'Customer',exact:true}).click();const options=await p.getByRole('listbox',{name:'Customers',exact:true}).getByRole('option').allTextContents();assert.deepEqual(options.map(s=>s.trim()),accounts.map(a=>a[1]));await p.keyboard.press('Escape');
   for(const label of ['Find New Prospects','Schedule Outbound','Add Account Context','Get Account Summary','Conduct SEO Audit'])assert.ok(await p.locator('nav').getByRole('button',{name:label,exact:true}).isEnabled(),label);
   for(const label of ['Find Prospects','Schedule Outbound','Conduct SEO Audit'])assert.ok(await p.locator('.suggestions').getByRole('button',{name:label,exact:true}).isEnabled(),label);
   assert.equal(await p.locator('[aria-disabled="true"]').count(),0);
   assert.equal(await p.locator('.welcome-copy,.composer-note,.data-note,.section-subtitle,.nav-caption,.nav-foot').count(),0);
   const geometry=await p.locator('.chat').evaluate(e=>({w:e.getBoundingClientRect().width,bg:getComputedStyle(document.querySelector('.navigation')).backgroundColor}));assert.equal(geometry.w,768);assert.equal(geometry.bg,'rgba(2, 71, 114, 0.03)');
   const visual=await p.evaluate(()=>{const box=s=>{const r=document.querySelector(s).getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom}};return{nav:box('.navigation'),chat:box('.chat'),performance:box('.performance'),logo:box('.nav-brand img'),avatar:box('.profile'),customer:box('.customer-logo'),bear:box('.bear-frame'),identity:box('.identity'),pill:box('.suggestions button'),composer:box('.composer'),revenue:box('.revenue'),font:getComputedStyle(document.body).fontFamily,pane:getComputedStyle(document.querySelector('.performance')).backgroundColor,pillBorder:getComputedStyle(document.querySelector('.suggestions button')).borderTopStyle,pillColor:getComputedStyle(document.querySelector('.suggestions button')).borderTopColor,pillRadius:getComputedStyle(document.querySelector('.suggestions button')).borderTopLeftRadius,white:getComputedStyle(document.querySelector('.chat')).backgroundColor}});
   assert.deepEqual([visual.nav.w,visual.chat.w,visual.performance.w],[576,768,576]);assert.deepEqual([visual.logo.w,visual.logo.h],[125,52]);assert.deepEqual([visual.avatar.w,visual.avatar.h],[62,62]);assert.deepEqual([visual.customer.w,visual.customer.h],[92,34]);assert.deepEqual([visual.bear.w,visual.bear.h,visual.bear.y],[100,100,62]);assert.deepEqual([visual.identity.w,visual.identity.h,visual.identity.y],[140,70,145]);assert.deepEqual([visual.pill.w,visual.pill.h],[190,150]);assert.equal(visual.pillBorder,'dashed');assert.equal(visual.pillColor,'rgb(2, 71, 114)');assert.equal(visual.pillRadius,'40px');assert.equal(visual.composer.w,620);assert.ok(Math.abs(1080-visual.composer.bottom-62)<1);assert.equal(visual.pane,'rgba(2, 71, 114, 0.03)');assert.equal(visual.white,'rgb(255, 255, 255)');assert.ok(visual.font.includes('Outfit'));assert.ok(visual.revenue.bottom<=1055);
   assert.equal(await p.locator('tbody tr').count(),10);assert.equal(await p.locator('.suggestions button').count(),3);assert.equal(await p.locator('nav button').count(),5);assert.equal(await p.locator('.section-controls button').count(),6);assert.ok(await p.locator('.section-controls button').evaluateAll(es=>es.every(e=>getComputedStyle(e).color==='rgba(0, 0, 0, 0.33)')));assert.ok(await p.locator('tbody td').first().evaluate(e=>getComputedStyle(e).borderTopWidth==='0px'));
   assert.equal(await p.locator('.agent-avatar').count(),4);assert.ok(await p.locator('.revenue .metric-change svg').evaluate(e=>getComputedStyle(e).fill==='rgb(3, 165, 73)'));
   await p.screenshot({path:`${out}/functional-${name}-desktop.png`,animations:'disabled'});
   assert.deepEqual(errors,[]);assert.ok(requests.every(r=>r.url.startsWith(origin)&&r.method==='GET'),'No external or mutating network calls');
  }finally{await context.close()}
 });
 await check('Retained composer, analytics controls, utility dialogs and reduced-motion behavior',async()=>{
  const {page:p,context}=await newPage(browser);try{
   assert.ok(await p.getByLabel('Submit task',{exact:true}).isDisabled());await input(p).fill('   ');assert.ok(await p.getByLabel('Submit task',{exact:true}).isDisabled());await input(p).fill('Line one');await input(p).press('Shift+Enter');await input(p).press('x');assert.match(await input(p).inputValue(),/Line one\nx/);assert.equal(await progress(p).count(),0);await input(p).fill('');
   for(const section of['purchases','performance']){const event=p.waitForEvent('download');await p.getByLabel(`Download ${section}`,{exact:true}).click();const file=await event;const csv=await readFile(await file.path(),'utf8');if(section==='purchases'){assert.equal(csv.trim().split('\r\n').length,11);assert.match(csv,/Conversion %/)}else assert.match(csv,/Monthly revenue CAD/);await p.getByLabel(`Share ${section}`,{exact:true}).click();assert.ok((await p.evaluate(()=>window.__copied)).endsWith(`#pela/${section}`));await p.getByLabel(`Refresh ${section}`,{exact:true}).click();assert.match(await p.getByLabel(`Refresh ${section}`,{exact:true}).locator('svg').getAttribute('class'),/spin/);await p.clock.runFor(650);await tick();assert.doesNotMatch(await p.getByLabel(`Refresh ${section}`,{exact:true}).locator('svg').getAttribute('class')||'',/spin/);assert.match(await p.getByRole('status').allTextContents().then(ts=>ts.join(' ')),/Sample data refreshed/);}
   for(const label of['Support','Billing','Settings']){const trigger=p.getByRole('button',{name:label,exact:true});await trigger.focus();await trigger.press('Enter');assert.ok(await p.getByRole('dialog',{name:label,exact:true}).isVisible());await p.getByLabel('Close dialog',{exact:true}).click();assert.ok(await trigger.evaluate(e=>e===document.activeElement));}
   await p.getByRole('button',{name:'Settings',exact:true}).click();await p.getByRole('checkbox').check();await p.getByLabel('Close dialog',{exact:true}).click();assert.ok((await p.locator('.bear-frame img').getAttribute('src')).endsWith('bear-still.png'));
   await p.emulateMedia({reducedMotion:'no-preference'});await p.emulateMedia({reducedMotion:'reduce'});await tick();assert.ok((await p.locator('.bear-frame img').getAttribute('src')).endsWith('bear-still.png'));
   await p.emulateMedia({reducedMotion:'no-preference'});await tick();assert.ok((await p.locator('.bear-frame img').getAttribute('src')).endsWith('bear.gif'));
  }finally{await context.close()}
 });
 await check('Navigation starts seven-stage workflow; exact controlled boundaries and semantics',async()=>{
  const {page:p,context}=await newPage(browser);try{
   await navSEO(p).click();assert.equal(await progress(p).count(),1);assert.equal(await progress(p).getAttribute('data-customer'),'pela');assert.equal(await progress(p).getAttribute('data-site'),'pelacase.com');assert.equal(await progress(p).locator('.audit-site').innerText(),'pelacase.com');assert.equal(await p.locator('.agent-status').innerText(),'Is Working');
   let vals=await stageValues(p);assert.deepEqual(vals.map(v=>v.label),stages);assert.ok(vals.every(v=>v.min===0&&v.max===100&&v.now===0));
   for(let i=0;i<7;i++){
    await p.clock.runFor(1500);await tick();vals=await stageValues(p);assert.ok(vals[i].now>=49&&vals[i].now<=51,`${stages[i]} reaches half`);assert.ok(vals.slice(0,i).every(v=>v.now===100));assert.ok(vals.slice(i+1).every(v=>v.now===0));assert.equal(await progress(p).locator('.stage-complete').count(),i);
    if(i===0)await p.screenshot({path:`${out}/functional-${name}-progress.png`,animations:'disabled'});
    await p.clock.runFor(i===6?1499:1500);await tick();
   }
   assert.equal(await complete(p).count(),0,'Not complete at20,999ms');await p.clock.runFor(1);await tick();assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),1);assert.equal(await p.locator('.agent-status').innerText(),'Is Ready');
   assert.match(await complete(p).innerText(),/SEO Audit Report/);assert.equal(await complete(p).getAttribute('data-site'),'pelacase.com');assert.equal(await complete(p).locator('.audit-site').innerText(),'pelacase.com');await p.screenshot({path:`${out}/functional-${name}-complete.png`,animations:'disabled'});
  }finally{await context.close()}
 });
 await check('Suggestion and typed entry points, known-domain routing, unsupported-domain clarification',async()=>{
  const {page:p,context}=await newPage(browser);try{
   await p.locator('.suggestions').getByRole('button',{name:'Conduct SEO Audit',exact:true}).click();assert.equal(await progress(p).count(),1);await reset(p);
   await select(p,'miik');await submit(p,"I'd like to conduct an SEO audit");assert.equal(await progress(p).getAttribute('data-customer'),'miik');await reset(p);
   await select(p,'blume');await submit(p,'Audit pelacase.com');assert.equal(await customerValue(p),'pela');assert.equal(await progress(p).getAttribute('data-customer'),'pela');await reset(p);
   await submit(p,'Audit unsupported.example');assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);assert.match(await p.locator('.conversation').innerText(),/choose|customer|select/i);
   await submit(p,"Don't conduct an SEO audit");assert.equal(await progress(p).count(),0);
  }finally{await context.close()}
 });
 await check('Brand-name and pasted-URL routing integrates with the UI; ambiguous or negated requests never silently fall back',async()=>{
  const {page:p,context}=await newPage(browser);try{
   const named=[['Review Pela Case','pela'],['Scan Ugmonk','ugmonk'],['Analyze kaden & kai','kaden-kai'],['Assess Miik','miik'],['Check Blume','blume'],['SEO Black Blocks Game','black-blocks']];
   for(const[text,id]of named){await submit(p,text);assert.equal(await customerValue(p),id,text);assert.equal(await progress(p).last().getAttribute('data-customer'),id);assert.equal(await progress(p).last().locator('.audit-site').innerText(),accounts.find(a=>a[0]===id)[1]);}
   for(const[id,domain]of accounts){await submit(p,`https://www.${domain}/collections/all?ref=usability`);assert.equal(await customerValue(p),id);assert.equal(await progress(p).last().getAttribute('data-site'),domain)}
   await submit(p,'https://blume.com/products/test');assert.equal(await customerValue(p),'blume');assert.equal(await progress(p).last().getAttribute('data-site'),'blume.ca');
   for(const text of['Audit Pela and Ugmonk','Audit Pela and Acme','Audit pelacase.com for Miik','Audit pelacase.com and unsupported.example','Audit Acme','Audit unsupported.example',"Don't audit Miik",'Do not scan Pela','Pela','Write an advertisement']){const selected=await customerValue(p),ids=await progress(p).evaluateAll(es=>es.map(e=>e.dataset.runid));await submit(p,text);assert.equal(await customerValue(p),selected,text);assert.deepEqual(await progress(p).evaluateAll(es=>es.map(e=>e.dataset.runid)),ids,text);assert.match(await p.locator('.message.assistant').last().innerText(),/customer|website|check|request|No new audit/i)}
  }finally{await context.close()}
 });
 await check('Natural repeat requests create separate active attempts without a composer lock',async()=>{
  const {page:p,context}=await newPage(browser);try{
   await select(p,'miik');await submit(p,'Can you help us with an SEO audit?');let count=1;for(const phrase of['again','run it again','try again','Please do that again','Run another audit for the same website','I want to run another SEO audit']){await input(p).fill(phrase);assert.ok(await p.getByLabel('Submit task',{exact:true}).isEnabled());await input(p).press('Enter');await tick();assert.equal(await progress(p).count(),++count);assert.equal(await customerValue(p),'miik')}const ids=await progress(p).evaluateAll(es=>es.map(e=>e.dataset.runid));assert.equal(new Set(ids).size,7);assert.ok((await progress(p).evaluateAll(es=>es.map(e=>e.dataset.site))).every(site=>site==='miik.ca'));
  }finally{await context.close()}
 });
 await check('Every non-SEO navigation and suggestion action produces a concise honest scope acknowledgement',async()=>{
  const {page:p,context}=await newPage(browser);try{
   for(const label of['Find New Prospects','Schedule Outbound','Add Account Context','Get Account Summary']){await p.locator('nav').getByRole('button',{name:label,exact:true}).click();assert.equal(await progress(p).count(),0);const reply=await p.locator('.message.assistant').last().innerText();assert.match(reply,/not connected in this prototype/i);assert.ok(reply.length<220);assert.doesNotMatch(reply,/Willow Collective|Day 9|High priority/);assert.equal(await p.locator('.agent-status').innerText(),'Is Ready')}
  }finally{await context.close()}
  for(const label of['Find Prospects','Schedule Outbound']){const{page:p,context}=await newPage(browser);try{await p.locator('.suggestions').getByRole('button',{name:label,exact:true}).click();assert.equal(await progress(p).count(),0);assert.match(await p.locator('.message.assistant').last().innerText(),/not connected in this prototype/i)}finally{await context.close()}}
 });
 await check('Independent concurrent same-customer attempts, active-target routing, immutable sites and retained histories',async()=>{
  const {page:p,context}=await newPage(browser);try{
   await navSEO(p).click();const first=await progress(p).getAttribute('data-runid');await p.clock.runFor(1000);await submit(p,'Conduct an SEO audit');assert.equal(await progress(p).count(),2);const second=await progress(p).last().getAttribute('data-runid');assert.notEqual(second,first);assert.ok(await navSEO(p).isEnabled());await input(p).fill('Audit Pela');assert.ok(await p.getByLabel('Submit task',{exact:true}).isEnabled());await input(p).fill('');
   await select(p,'ugmonk');assert.equal(await progress(p).count(),0);assert.equal(await p.locator('.agent-status').innerText(),'Is Ready');await submit(p,'Audit pelacase.com');assert.equal(await customerValue(p),'pela');assert.equal(await progress(p).count(),3);const third=await progress(p).last().getAttribute('data-runid');assert.ok(![first,second].includes(third));
   for(const[id,domain]of accounts.slice(1)){await select(p,id);await navSEO(p).click();assert.equal(await progress(p).getAttribute('data-customer'),id);assert.equal(await progress(p).getAttribute('data-site'),domain);assert.equal(await progress(p).locator('.audit-site').innerText(),domain)}
   await p.clock.runFor(20000);await tick();await select(p,'pela');assert.equal(await complete(p).count(),1,'First independent run completes at its own deadline');assert.equal(await progress(p).count(),2);assert.equal(await p.locator('.agent-status').innerText(),'Is Working');await p.clock.runFor(1000);await tick();
   for(const[id,domain]of accounts){await select(p,id);assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),id==='pela'?3:1);assert.ok((await complete(p).evaluateAll(es=>es.map(e=>e.dataset.site))).every(site=>site===domain));assert.ok((await complete(p).locator('.audit-site').allTextContents()).every(site=>site===domain));assert.equal(await p.locator('.agent-status').innerText(),'Is Ready')}
   await select(p,'pela');await navSEO(p).click();assert.equal(await complete(p).count(),3);await p.clock.runFor(21000);await tick();assert.equal(await complete(p).count(),4);
  }finally{await context.close()}
 });
 await check('Pointer double-click is one gesture; intentional repeats stay active and older cards do not steal scroll or focus',async()=>{
  const {page:p,context}=await newPage(browser,{reducedMotion:'reduce'});try{
   await navSEO(p).dblclick();assert.equal(await progress(p).count(),1);await p.clock.runFor(1000);await navSEO(p).click();assert.equal(await progress(p).count(),2);
   const box=p.locator('.conversation');await input(p).fill('A draft to keep');await input(p).focus();await box.evaluate(e=>{e.scrollTop=e.scrollHeight});await tick();const before=await box.evaluate(e=>e.scrollTop);await p.clock.runFor(2000);await tick();assert.ok(Math.abs((await box.evaluate(e=>e.scrollTop))-before)<=1,'Older first run stage change cannot steal viewport');assert.ok(await input(p).evaluate(e=>e===document.activeElement));assert.equal(await input(p).inputValue(),'A draft to keep');
   await submit(p,'Audit Pela');assert.equal(await progress(p).count(),3);assert.ok(await navSEO(p).isEnabled());
  }finally{await context.close()}
 });
 await check('Reset/reload cancel all runs without ghost completions',async()=>{
  const {page:p,context}=await newPage(browser);try{
   for(const[id]of accounts){await select(p,id);await navSEO(p).click()}await p.clock.runFor(7000);await reset(p);await p.clock.runFor(30000);await tick();
   for(const[id]of accounts){await select(p,id);assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);assert.equal(await p.locator('.message').count(),0);assert.equal(await p.locator('.agent-status').innerText(),'Is Ready')}
   await navSEO(p).click();await p.reload();await tick();assert.equal(await customerValue(p),'pela');assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);
  }finally{await context.close()}
 });
 await check('Browser reload clears all state and stale hash while first incoming shared links remain meaningful',async()=>{
  // NavigationTiming must remain native: Playwright clock replaces performance entries with an empty list.
  const {page:p,context}=await newPage(browser,{clock:false,path:'/wsi-plus/#miik/performance'});try{
   assert.equal(await customerValue(p),'miik');assert.equal(await p.evaluate(()=>performance.getEntriesByType('navigation')[0]?.type),'navigate');await navSEO(p).click();await input(p).fill('A draft');await p.reload();await p.waitForFunction(()=>location.hash==='');await tick();assert.equal(await customerValue(p),'pela');assert.equal(new URL(p.url()).hash,'');assert.equal(await p.evaluate(()=>performance.getEntriesByType('navigation')[0]?.type),'reload');log.reloadNavigationType='reload';assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);assert.equal(await input(p).inputValue(),'');await select(p,'miik');assert.equal(await progress(p).count(),0);assert.equal(await p.locator('.message').count(),0);assert.equal(await p.locator('.welcome-copy,.composer-note,.data-note,.onboarding').count(),0);
  }finally{await context.close()}
 });
 await check('Persisted page-cache restoration resets runs/UI and suppresses stale share, report and refresh callbacks',async()=>{
  const {page:p,context}=await newPage(browser,{share:'deferred'});try{
   await navSEO(p).click();await select(p,'miik');await navSEO(p).click();await p.clock.runFor(21000);await tick();await complete(p).getByLabel('Share SEO audit report',{exact:true}).click();await input(p).fill('A draft');await p.getByLabel('Refresh performance',{exact:true}).click();await p.getByLabel('Open profile menu',{exact:true}).click();await p.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));await tick();assert.equal(await customerValue(p),'pela');assert.equal(await p.locator('.profile-flyout,dialog[open],.spin').count(),0);assert.equal(await input(p).inputValue(),'');assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);await p.evaluate(()=>window.__rejectShare(new Error('Late native-share rejection')));await p.clock.runFor(30000);await tick();assert.equal(await p.locator('dialog[open],.toast').count(),0);for(const[id]of accounts){await select(p,id);assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);assert.equal(await p.locator('.message').count(),0)}
   await select(p,'pela');await navSEO(p).click();await p.clock.runFor(21000);await tick();let downloads=0;p.on('download',()=>downloads++);await context.route(REPORT_URL,async route=>{await new Promise(resolve=>setTimeout(resolve,300));await route.fulfill({status:200,contentType:'application/pdf',headers:{'Access-Control-Allow-Origin':'*'},body:transportPdf}).catch(()=>{})});await complete(p).getByLabel('Download SEO audit report',{exact:true}).click();await p.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));await new Promise(resolve=>setTimeout(resolve,450));await tick();assert.equal(downloads,0);assert.equal(await p.locator('dialog[open]').count(),0);assert.equal(await complete(p).count(),0);assert.equal(await customerValue(p),'pela');
  }finally{await context.close()}
 });
 await check('Native history return starts a clean default session without requiring a manual reset',async()=>{
  const {page:p,context}=await newPage(browser,{clock:false});try{
   await select(p,'miik');await navSEO(p).click();await input(p).fill('A draft');await p.goto(origin+'/session-away.html');await p.goBack();await tick();assert.equal(await customerValue(p),'pela');assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);assert.equal(await input(p).inputValue(),'');log.historyReturnUsedPageCache=await p.evaluate(()=>window.__pageShowEvents.includes(true));assert.equal(await p.locator('.welcome-copy,.onboarding,.composer-note,.data-note').count(),0);
  }finally{await context.close()}
 });
 await check('Actual React unmount clears owner intervals and remount starts with no prior audit',async()=>{
  const context=await browser.newContext({viewport:{width:1920,height:1080}});const p=await context.newPage();const errors=[];p.on('pageerror',e=>{errors.push(e.message);log.errors.push({url:p.url(),message:e.message})});try{
   await p.clock.install({time:new Date('2026-11-26T12:00:00Z')});await p.goto(lifecycleOrigin+'/tests/unmount-harness.html');await p.waitForFunction(()=>window.__harnessReady===true);await p.clock.pauseAt(await p.evaluate(()=>Date.now()+10));
   await p.evaluate(()=>{
    const set=window.setInterval.bind(window),clear=window.clearInterval.bind(window),timeout=window.setTimeout.bind(window),clearTimeout=window.clearTimeout.bind(window);window.__intervalIds=new Set();window.__intervalCallbacks=0;window.__auditTimeoutIds=new Set();window.__auditTimeoutCallbacks=0;
    window.setInterval=(fn,delay,...args)=>{let id;id=set((...values)=>{window.__intervalCallbacks++;return typeof fn==='function'?fn(...values):eval(fn)},delay,...args);window.__intervalIds.add(id);return id};
    window.clearInterval=id=>{window.__intervalIds.delete(id);return clear(id)};
    window.setTimeout=(fn,delay,...args)=>{let id;const audit=Number(delay)>0&&Number(delay)<=21000&&Number(delay)%3000===0;id=timeout((...values)=>{window.__auditTimeoutIds.delete(id);if(audit)window.__auditTimeoutCallbacks++;return typeof fn==='function'?fn(...values):eval(fn)},delay,...args);if(audit)window.__auditTimeoutIds.add(id);return id};
    window.clearTimeout=id=>{window.__auditTimeoutIds.delete(id);return clearTimeout(id)};window.__mount();
   });await tick();assert.equal(await input(p).getAttribute('placeholder'),'');await p.clock.runFor(330);await tick();assert.equal(await input(p).getAttribute('placeholder'),'Tas');await p.clock.runFor(660);await tick();assert.equal(await input(p).getAttribute('placeholder'),'Task WSI+');await navSEO(p).click();await p.clock.runFor(6500);await tick();assert.equal(await progress(p).count(),1);assert.ok(await p.evaluate(()=>window.__intervalIds.size>=1));
   await reset(p);assert.equal(await p.evaluate(()=>window.__intervalIds.size),0,'Reset disposes audit intervals');assert.equal(await p.evaluate(()=>window.__auditTimeoutIds.size),0,'Reset disposes stage deadline timeouts');const resetCallbacks=await p.evaluate(()=>window.__intervalCallbacks+window.__auditTimeoutCallbacks);await p.clock.runFor(30000);assert.equal(await p.evaluate(()=>window.__intervalCallbacks+window.__auditTimeoutCallbacks),resetCallbacks,'No audit callbacks after reset');
   await navSEO(p).click();await p.clock.runFor(21000);await tick();assert.equal(await complete(p).count(),1);assert.equal(await p.evaluate(()=>window.__intervalIds.size),0,'Completed run disposes its interval');assert.equal(await p.evaluate(()=>window.__auditTimeoutIds.size),0,'Completed run disposes deadlines');
   await navSEO(p).click();await p.clock.runFor(6500);await tick();
   await p.evaluate(()=>window.__unmount());await tick();assert.equal(await p.evaluate(()=>window.__intervalIds.size),0,'All App-owned intervals cleared');assert.equal(await p.evaluate(()=>window.__auditTimeoutIds.size),0,'Stage deadline timeouts cleared on unmount');const callbacks=await p.evaluate(()=>window.__intervalCallbacks+window.__auditTimeoutCallbacks);await p.clock.runFor(30000);await tick();assert.equal(await p.evaluate(()=>window.__intervalCallbacks+window.__auditTimeoutCallbacks),callbacks,'No owner clock callbacks after unmount');
   await p.evaluate(()=>window.__mount());await tick();assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);assert.equal(await p.locator('.agent-status').innerText(),'Is Ready');await p.evaluate(()=>window.__unmount());assert.deepEqual(errors,[]);
  }finally{await context.close()}
 });
 await check('Active profile menu, real identity/contact panels, current-account Continue, local Sign Out and keyboard dismissal',async()=>{
  const {page:p,context,requests}=await newPage(browser);try{
   const trigger=p.getByRole('button',{name:'Open profile menu',exact:true});await trigger.click();const menu=p.getByRole('dialog',{name:'Profile menu',exact:true});assert.ok(await menu.isVisible());await p.screenshot({path:`${out}/functional-${name}-profile.png`,animations:'disabled'});
   assert.match(await menu.innerText(),/John Smith/);assert.match(await menu.innerText(),/jsmith@wsi.ai/);assert.ok(await menu.getByRole('img',{name:'John Smith',exact:true}).isVisible());assert.deepEqual(await menu.locator('li').allTextContents(),['Profile','WSI Directory','Switch Accounts','Sign Out']);for(const label of['Profile','WSI Directory','Switch Accounts','Sign Out'])assert.ok(await menu.getByRole('button',{name:label,exact:true}).isEnabled());
   assert.equal(await p.evaluate(()=>document.activeElement.textContent),'Profile');await p.keyboard.press('ArrowDown');assert.equal(await p.evaluate(()=>document.activeElement.textContent),'WSI Directory');await p.keyboard.press('End');assert.equal(await p.evaluate(()=>document.activeElement.textContent),'Sign Out');await p.keyboard.press('Escape');assert.ok(await menu.isHidden());assert.ok(await trigger.evaluate(e=>e===document.activeElement));await trigger.click();await p.mouse.click(700,400);await tick();assert.ok(await menu.isHidden());assert.ok(await trigger.evaluate(e=>e===document.activeElement));
   await select(p,'miik');await navSEO(p).click();const first=await progress(p).getAttribute('data-runid');
   for(const label of['Profile','WSI Directory','Switch Accounts']){await trigger.click();await menu.getByRole('button',{name:label,exact:true}).click();const panel=p.getByRole('dialog',{name:label,exact:true});assert.ok(await panel.isVisible());assert.match(await panel.innerText(),/John Smith/);assert.match(await panel.innerText(),/jsmith@wsi.ai/);if(label==='Profile')assert.ok(await panel.getByRole('img',{name:'John Smith',exact:true}).isVisible());if(label==='Switch Accounts')await panel.getByRole('button',{name:'Continue as John Smith',exact:true}).click();else await p.getByLabel('Close dialog',{exact:true}).click();assert.ok(await panel.isHidden());assert.equal(await customerValue(p),'miik');assert.equal(await progress(p).getAttribute('data-runid'),first)}
   await trigger.click();await menu.getByRole('button',{name:'Sign Out',exact:true}).click();assert.equal(await customerValue(p),'pela');assert.equal(await progress(p).count(),0);assert.equal(await complete(p).count(),0);assert.ok(await menu.isHidden());await p.clock.runFor(30000);await select(p,'miik');assert.equal(await progress(p).count(),0);assert.equal(await p.locator('.message').count(),0);assert.ok(requests.every(r=>r.url.startsWith(origin)&&r.method==='GET'),'No authentication/backend calls');
  }finally{await context.close()}
 });
 await check('Responsive composer/progress, drawer keyboard cycles, menu inside drawer, breakpoint cleanup',async()=>{
  const {page:p,context}=await newPage(browser);try{
   for(const[width,height]of[[1440,900],[1024,768],[390,844],[320,568],[844,390]]){
    await p.setViewportSize({width,height});await tick();assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`No horizontal page overflow at${width}`);
    assert.ok(await p.locator('.composer').evaluate(e=>{const b=e.getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight}),`Composer visible at${width}×${height}`);
   }
   await p.setViewportSize({width:390,height:844});await p.getByLabel('Open navigation',{exact:true}).click();const drawer=p.getByRole('dialog',{name:'Main navigation',exact:true});assert.ok(await drawer.isVisible());
   for(let i=0;i<12;i++){await p.keyboard.press('Tab');assert.ok(await drawer.evaluate(e=>e.contains(document.activeElement)))}for(let i=0;i<12;i++){await p.keyboard.press('Shift+Tab');assert.ok(await drawer.evaluate(e=>e.contains(document.activeElement)))}
   await p.keyboard.press('Escape');assert.ok(await drawer.isHidden());assert.ok(await p.getByLabel('Open navigation',{exact:true}).evaluate(e=>e===document.activeElement));
   await p.locator('.suggestions').getByRole('button',{name:'Conduct SEO Audit',exact:true}).click();assert.ok(await progress(p).isVisible());assert.ok(await progress(p).evaluate(e=>e.getBoundingClientRect().width<=innerWidth));await p.screenshot({path:`${out}/functional-${name}-mobile-progress.png`,animations:'disabled'});
   await p.getByLabel('Open performance',{exact:true}).click();const performance=p.getByRole('dialog',{name:'Marketing performance',exact:true});assert.ok(await performance.isVisible());
   await p.getByLabel('Open profile menu',{exact:true}).click();await p.keyboard.press('Escape');assert.ok(await p.getByRole('dialog',{name:'Profile menu',exact:true}).isHidden());assert.ok(await performance.isVisible(),'Escaping profile menu preserves originating performance drawer');assert.ok(await p.getByLabel('Open profile menu',{exact:true}).evaluate(e=>e===document.activeElement));
   await p.setViewportSize({width:1920,height:1080});await tick();assert.equal(await p.locator('.performance.open').count(),0);assert.equal(await p.locator('main[inert],.navigation[inert]').count(),0);
   await p.setViewportSize({width:390,height:844});await p.getByLabel('Open navigation',{exact:true}).click();await p.setViewportSize({width:1024,height:768});await tick();assert.equal(await p.locator('.navigation.open').count(),0);assert.equal(await p.locator('main[inert],.performance[inert]').count(),0);
  }finally{await context.close()}
 });
 await check('A real elapsed-time run lasts21seconds and completes every stage without fake clocks',async()=>{
  const {page:p,context,errors}=await newPage(browser,{clock:false});try{
   const started=performance.now();await navSEO(p).click();await progress(p).waitFor();assert.equal(await complete(p).count(),0);
   await p.waitForTimeout(3050);assert.equal(await progress(p).locator('.stage-complete').count(),1);assert.equal(await progress(p).locator('.stage-active .audit-stage-label').innerText(),stages[1]);
   await complete(p).waitFor({timeout:21000});const elapsed=performance.now()-started;assert.ok(elapsed>=20900&&elapsed<23500,`Observed${elapsed.toFixed(0)}ms`);log.realTimingMs=Math.round(elapsed);assert.equal(await p.locator('.agent-status').innerText(),'Is Ready');await p.screenshot({path:`${out}/functional-${name}-real-complete.png`,animations:'disabled'});assert.deepEqual(errors,[]);
  }finally{await context.close()}
 });
 await check('Static subdirectory, local assets, hash navigation and no runtime/backend errors',async()=>{
  const {page:p,context,errors,requests}=await newPage(browser,{path:'/wsi-plus/#miik/performance',viewport:{width:390,height:844}});try{
   assert.equal(await customerValue(p),'miik');assert.ok(await p.locator('.performance.open').isVisible());await p.keyboard.press('Escape');
   await p.evaluate(()=>{location.hash='blume/purchases'});await tick();assert.equal(await customerValue(p),'blume');assert.ok(await p.locator('.performance.open').isVisible());
   for(const[id]of accounts){await p.keyboard.press('Escape');await p.getByLabel('Open navigation',{exact:true}).click();await select(p,id);await p.getByLabel('Open performance',{exact:true}).click();await tick();const logo=await p.locator('.customer-logo').evaluate(e=>({loaded:e.complete&&e.naturalWidth>0&&e.naturalHeight>0,fit:getComputedStyle(e).objectFit}));assert.ok(logo.loaded,`${id} logo loads`);assert.equal(logo.fit,'contain',`${id} logo preserves source aspect ratio`)}
   assert.deepEqual(errors,[]);assert.ok(requests.every(r=>r.url.startsWith(origin)&&r.method==='GET'),'No external calls/backend actions');
  }finally{await context.close()}
 });
 await check('Canonical report URL, download transport and native/copy/manual/cancel sharing (isolated test-only PDF fixture)',async()=>{
   for(const mode of['native','copy','denied','cancel']){
    const {page:p,context}=await newPage(browser,{share:mode});try{
     const body=suppliedPdf||transportPdf;
     await context.route(REPORT_URL,route=>route.fulfill({status:200,contentType:'application/pdf',headers:{'Access-Control-Allow-Origin':'*'},body}));
     await navSEO(p).click();await p.clock.runFor(21200);await tick();const link=complete(p).locator('.audit-report-link');assert.notEqual(await link.getAttribute('aria-disabled'),'true');const url=new URL(await link.getAttribute('href'),p.url()).href;
     assert.equal(url,REPORT_URL);assert.equal(await link.getAttribute('target'),'_blank');assert.equal(await link.getAttribute('rel'),'noopener noreferrer');
     if(mode==='copy'){
      const downloadPromise=p.waitForEvent('download');await complete(p).getByLabel('Download SEO audit report',{exact:true}).click();const file=await downloadPromise;assert.equal(hash(await readFile(await file.path())),hash(body));
      // Intercept popup navigation with a harmless HTML response to verify the intended target in every engine.
      await context.unroute(REPORT_URL);await context.route(REPORT_URL,route=>route.fulfill({status:200,contentType:'text/html',body:'<title>Test-only canonical URL navigation target</title>'}));
      const popupPromise=p.waitForEvent('popup');await link.click();const popup=await popupPromise;await popup.waitForLoadState('domcontentloaded');assert.equal(popup.url(),url);await popup.close();
     }
     await complete(p).getByLabel('Share SEO audit report',{exact:true}).click();await tick();
     if(mode==='native')assert.equal(await p.evaluate(()=>window.__shared.url),url);
     if(mode==='copy')assert.equal(await p.evaluate(()=>window.__copied),url);
     if(mode==='denied')assert.equal(await p.getByRole('textbox',{name:'Share link',exact:true}).inputValue(),url);
     if(mode==='cancel')assert.equal(await p.locator('dialog[open]').count(),0);
    }finally{await context.close()}
   }
   if(suppliedPdf)results.pdf.status='supplied-file-transport-verified';
  });
 await check('404/non-PDF report response uses explicit unavailable fallback without invented content',async()=>{
  for(const status of[404,200]){const {page:p,context}=await newPage(browser);try{
   await context.route(REPORT_URL,route=>route.fulfill({status,contentType:'text/html',headers:{'Access-Control-Allow-Origin':'*'},body:'Not a PDF'}));await navSEO(p).click();await p.clock.runFor(21200);await tick();await complete(p).getByLabel('Download SEO audit report',{exact:true}).click();await tick();const dialog=p.locator('dialog[open]');assert.ok(await dialog.isVisible());assert.match(await dialog.innerText(),/unavailable|could not|cannot|not.*available/i);assert.ok(await dialog.locator(`a[href="${REPORT_URL}"]`).count()>0);
  }finally{await context.close()}}
 });
 await check('All six customers and repeated attempts open/download the same canonical PDF bytes (transport fixture only)',async()=>{
  const {page:p,context}=await newPage(browser);try{
   const body=suppliedPdf||transportPdf;await context.route(REPORT_URL,route=>route.fulfill({status:200,contentType:'application/pdf',headers:{'Access-Control-Allow-Origin':'*'},body}));
   for(const[id]of accounts){await select(p,id);await navSEO(p).click()}await p.clock.runFor(21000);await tick();const hashes=[];
   for(const[id]of accounts){
    await select(p,id);assert.equal(await complete(p).count(),1);const link=complete(p).locator('.audit-report-link');assert.equal(await link.getAttribute('href'),REPORT_URL);
    const event=p.waitForEvent('download');await complete(p).getByLabel('Download SEO audit report',{exact:true}).click();const file=await event;hashes.push(hash(await readFile(await file.path())));
   }
   await select(p,'pela');await navSEO(p).click();await p.clock.runFor(21000);await tick();assert.equal(await complete(p).count(),2);assert.ok((await complete(p).locator('.audit-report-link').evaluateAll(es=>es.map(e=>e.href))).every(url=>url===REPORT_URL));
   const event=p.waitForEvent('download');await complete(p).last().getByLabel('Download SEO audit report',{exact:true}).click();const file=await event;hashes.push(hash(await readFile(await file.path())));assert.equal(hashes.length,7);assert.equal(new Set(hashes).size,1);assert.equal(hashes[0],hash(body));
  }finally{await context.close()}
 });
 await check('No JavaScript runtime errors across all functional workflow and lifecycle contexts',async()=>{assert.deepEqual(log.errors,[])});
 }finally{await browser.close();log.status=log.checks.some(c=>c.status==='failed')?'failed':'passed'}
}
try{for(const name of (process.env.TEST_ENGINES||'chromium,firefox,webkit').split(','))await runEngine(name)}finally{server.close();await lifecycleServer.close();results.finishedAt=new Date().toISOString();if(!suppliedPdf)results.summary.blocked+=1;await writeFile(resolve(out,'functional-results.json'),JSON.stringify(results,null,2));console.log(JSON.stringify(results.summary));if(results.summary.failed)process.exitCode=1;}
