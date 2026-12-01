import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const results=[];
for(const engine of ['chromium','webkit']){
 const browser=await({chromium,webkit}[engine]).launch({headless:true,...engine==='chromium'?{executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}:{}});
 try{const page=await browser.newPage();await page.goto(process.env.TEST_URL||'http://127.0.0.1:4177/');await page.evaluate(()=>document.fonts.ready);
 for(const[width,height]of[[1920,1080],[1920,900],[1512,1000],[1512,860],[1512,827],[1440,900]]){
 await page.setViewportSize({width,height});
 const positions=await page.evaluate(()=>{const bottom=s=>document.querySelector(s).getBoundingClientRect().bottom;return{settings:bottom('.nav-bottom>button:last-child svg'),composer:bottom('.composer'),sales:bottom('.sales'),revenue:bottom('.revenue-summary'),height:innerHeight}});
 for(const key of ['composer','sales','revenue'])assert.ok(Math.abs(positions[key]-positions.settings)<=1,`${engine} ${width}x${height}: ${key} ${JSON.stringify(positions)}`);
 assert.ok(positions.sales<height);results.push({engine,width,height,bottomInset:height-positions.settings,status:'passed'});
 }
 await page.screenshot({path:`/private/tmp/wsiplus-fixed-${engine}.png`});
 }finally{await browser.close()}
}
console.log(JSON.stringify(results,null,2));
