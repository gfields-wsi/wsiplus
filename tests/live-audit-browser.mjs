import{chromium,webkit}from'playwright';import assert from'node:assert/strict';import{readFile,writeFile}from'node:fs/promises';
const base=process.env.TEST_URL||'http://127.0.0.1:4180/';const results=[];
for(const engine of['chromium','webkit']){
 const b=await({chromium,webkit}[engine]).launch({headless:true,...engine==='chromium'?{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}:{}});
 try{const p=await b.newPage({viewport:{width:1512,height:827},acceptDownloads:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.evaluate(()=>document.fonts.ready);
 let creates=0;p.on('request',r=>{if(r.url().includes('action=create'))creates++});const box=p.locator('textarea');await box.fill('Hi. What is an SEO audit?');await box.press('Enter');assert.equal(await p.getByTestId('audit-progress').count(),0);
 await box.fill('can you help me?');await box.press('Enter');
 await box.fill('please conduct a SEO audit on Residences at Vantage Point');await box.press('Enter');
 await p.getByText('Certainly. Can you share the URL (like example.com)?',{exact:true}).waitFor();assert.equal(await p.getByTestId('audit-progress').count(),0);assert.equal(creates,0);
 await box.fill('sure');await box.press('Enter');assert.equal(creates,0);assert.equal(await p.getByTestId('audit-progress').count(),0);
 await box.fill("sure. It's https://example.com/");await box.press('Enter');await p.getByTestId('audit-progress').waitFor();await p.getByTestId('audit-complete').waitFor({timeout:150000});const first=p.getByTestId('audit-complete');assert.match(await first.innerText(),/example.com/);assert.doesNotMatch(await first.innerText(),/limited coverage/i);assert.equal(creates,1);
 const href=await first.locator('a').getAttribute('href');assert.match(href,/action=report/);assert.doesNotMatch(href,/auditreport.pdf/);
 const event=p.waitForEvent('download');await first.getByLabel('Download SEO audit report',{exact:true}).click();const file=await event;const pdf=await readFile(await file.path());assert.equal(pdf.subarray(0,5).toString(),'%PDF-');await writeFile(`/private/tmp/wsi-browser-${engine}.pdf`,pdf);
 const popup=p.waitForEvent('popup');await first.locator('a').click();const opened=await popup;await opened.waitForLoadState('domcontentloaded');const delivered=await p.request.get(href);assert.equal(delivered.status(),200);assert.match(delivered.headers()['content-type'],/application\/pdf/);await opened.close();
 await box.fill('Summarize the audit report');await box.press('Enter');await p.waitForTimeout(100);assert.match(await p.locator('.message.assistant').last().innerText(),/reviewed.*page|findings|detected/i);
 await box.fill('Can you now run a SEO audit for a different website?');await box.press('Enter');await p.getByText('Certainly. Which website?',{exact:true}).waitFor();
 await box.fill('https://www.php.net/');await box.press('Enter');await p.getByTestId('audit-complete').nth(1).waitFor({timeout:150000});assert.notEqual(await p.getByTestId('audit-complete').nth(1).locator('a').getAttribute('href'),href);
 await box.fill('Run an SEO audit for https://example.com/');await box.press('Enter');await p.getByLabel('Stop audit',{exact:true}).click();await p.getByText('SEO Audit Stopped',{exact:true}).waitFor();
 await p.reload();await p.waitForLoadState('networkidle');assert.equal(await p.locator('.audit-progress,.audit-complete,.message').count(),0);assert.deepEqual(errors,[]);results.push({engine,status:'passed',checks:['missing URL prompts without creating a job','pending audit resumes with URL','report card omits coverage label','information does not execute','live site-specific completion','real PDF download','report opens','summary','different website','distinct report identity','stop','refresh reset','no page errors']});
 }finally{await b.close();}
}
console.log(JSON.stringify(results,null,2));
