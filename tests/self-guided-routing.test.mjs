import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseAuditIntent,AuditStore} from '../src/audit.ts';
import {customers} from '../src/demo.ts';

const names=[['pela',['Pela','Pela Case','PelaCase','pelacase']],['ugmonk',['Ugmonk']],['kaden-kai',['kaden & kai','kaden and kai','kaden kai','KadenandKai']],['miik',['Miik']],['blume',['Blume']],['black-blocks',['Black Blocks','Black Blocks Game','blackblocksgame','BlackBlocks']]];
test('Every approved brand name and alias routes to that customer',()=>{
 for(const[id,aliases]of names)for(const alias of aliases)assert.deepEqual(parseAuditIntent(`Conduct an SEO audit for ${alias}`,'miik',customers),{kind:'audit',customerId:id},alias);
});
test('All approved action words route a named customer without keyword rigidity',()=>{
 for(const word of['audit','SEO','check','review','scan','analyze','assess'])assert.deepEqual(parseAuditIntent(`${word} Pela`,'ugmonk',customers),{kind:'audit',customerId:'pela'},word);
});
test('Pasted supported URLs, paths and the confirmed Blume domain alias route canonically',()=>{
 for(const customer of customers){const url=`https://www.${customer.domain}/collections/all?ref=usability`;assert.deepEqual(parseAuditIntent(url,'pela',customers),{kind:'audit',customerId:customer.id},url)}
 for(const value of['blume.com','https://BLUME.COM/products/test','Audit blume.com'])assert.deepEqual(parseAuditIntent(value,'pela',customers),{kind:'audit',customerId:'blume'},value);
});
test('Negative and unrelated requests never start audits',()=>{
 for(const value of["Don't audit Miik",'Do not scan Pela','Never audit Ugmonk','Pela','Ugmonk','Write an advertisement'])assert.equal(parseAuditIntent(value,'blume',customers).kind,'clarify',value);
});
test('Multiple aliases for one customer are not mistaken for distinct customers',()=>{
 assert.deepEqual(parseAuditIntent('Audit Pela and Pela Case','miik',customers),{kind:'audit',customerId:'pela'});
 assert.deepEqual(parseAuditIntent('Review Black Blocks Game at blackblocksgame.com','pela',customers),{kind:'audit',customerId:'black-blocks'});
});
test('Natural conversational and repeat requests select the current customer without rigid phrasing',()=>{
 for(const value of['again','run it again','try again','Please do that again','Run another audit for the same website',"I'd like to conduct an SEO audit",'I want to run another SEO audit','Can you help us with an SEO audit?'])assert.deepEqual(parseAuditIntent(value,'miik',customers),{kind:'audit',customerId:'miik'},value);
});
test('Every intentional request can run independently for the same customer with fixed site identity',()=>{
 let now=0;const store=new AuditStore(()=>now);const first=store.start('pela','pelacase.com');now=1000;const second=store.start('pela','pelacase.com');assert.ok(first&&second);assert.notEqual(first.id,second.id);now=3000;store.tick();const runs=store.getSnapshot();assert.equal(runs.length,2);assert.deepEqual(runs.map(r=>r.elapsedMs),[3000,2000]);assert.ok(runs.every(r=>r.site==='pelacase.com'));now=21000;store.tick();assert.deepEqual(store.getSnapshot().map(r=>r.status),['complete','running']);now=22000;store.tick();assert.ok(store.getSnapshot().every(r=>r.status==='complete'));assert.ok(store.getSnapshot().every(r=>r.site==='pelacase.com'));
});
