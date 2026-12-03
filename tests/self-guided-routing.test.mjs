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
