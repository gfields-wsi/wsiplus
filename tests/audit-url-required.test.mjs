import {test} from 'node:test';
import assert from 'node:assert/strict';
import {converse} from '../src/conversation.ts';
import {isAuditUrl} from '../src/audit.ts';
const customers=[{id:'pela',name:'Pela Case',domain:'pelacase.com'},{id:'miik',name:'Miik',domain:'miik.ca'}];
const chat=(t,m={})=>converse(t,'pela',customers,[],m);
const prompt='Certainly. Can you share the URL (like example.com)?';
test('Unknown company requests wait for a URL and remember the audit across replies',()=>{
 for(const name of ['Residences at Vantage Point','Acme','North Star Goods','Security First']){
  let r=chat('can you help me?');r=chat('please conduct a SEO audit on '+name,r.memory);
  assert.equal(r.action,'reply',name);assert.equal(r.text,prompt);assert.equal(r.memory.auditDiscussion.actionRequested,true);
  for(const t of ['sure',"It's not ready yet",name]){r=chat(t,r.memory);assert.equal(r.action,'reply',t)}
  r=chat("sure. It's https://example.com/OurSite?ID=ABC",r.memory);
  assert.equal(r.action,'audit');assert.equal(r.site,'example.com');assert.doesNotMatch(r.text,/vantage|point|pelacase/i);
 }
});
test('Pending URL requests do not accept invalid addresses or start the selected customer',()=>{
 for(const address of ['not a URL','http://localhost','https://127.0.0.1','ftp://example.com','https://example.com:8443','https://bad_host.com']){
  let r=chat('Audit Acme');r=chat(address,r.memory);assert.equal(r.action,'reply',address);
  r=chat("sure. It's example.org",r.memory);assert.equal(r.action,'audit',address);assert.equal(r.site,'example.org');
 }
});
test('Valid explicit URLs and configured company domains still run without confirmation',()=>{
 for(const t of ['Run an SEO audit on example.com','Audit https://example.com/path?q=1','Audit Miik'])assert.equal(chat(t).action,'audit',t);
 assert.equal(chat('Audit Acme and Miik').action,'reply');
});
test('Cancellation and new sessions clear a pending URL request',()=>{
 const r=chat('Audit Acme');const cancelled=chat('cancel',r.memory);
 assert.notEqual(chat("sure. It's example.org",cancelled.memory).action,'audit');
 assert.notEqual(chat("sure. It's example.org").action,'audit');
});
test('URL syntax guard distinguishes a website address from a company label',()=>{
 for(const t of ['example.com','https://example.org/Case?ID=ABC','http://www.example.com'])assert.ok(isAuditUrl(t),t);
 for(const t of ['Residences at Vantage Point','example','http://localhost','ftp://example.com','https://bad_host.com','https://example.com:8443'])assert.ok(!isAuditUrl(t),t);
});
