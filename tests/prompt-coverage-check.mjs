import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {converse} from '../src/conversation.ts';
const customers=[{id:'pela',domain:'pelacase.com',name:'Pela',aliases:['pela','pela case']},{id:'miik',domain:'miik.ca',name:'Miik',aliases:['miik']}];
const cases=[
['Hello there, WSI+!',null,'greeting'],['Could I get a hand here?',null,'help'],['Not sure where to begin',null,'help'],
["What’s SEO?",/search engine optimi[sz]ation/i,'seo'],['How can I improve rankings?',/content|search|page|relevan|technical/i,'rankings'],
['Do I need robots.txt?',/crawl|robot/i,'robots'],['What goes in an XML sitemap?',/sitemap|url|discover/i,'sitemap'],['Is a canonical the same as a redirect?',/canonical|duplicate|preferred|redirect/i,'canonical'],
['Should I buy backlinks?',/link|spam|buy/i,'backlinks'],['What do Core Web Vitals measure?',/loading|LCP|INP|CLS|experience/i,'vitals'],['How do I choose keywords?',/intent|query|keyword|audience/i,'keywords'],
['What counts as a conversion?',/action|conversion|purchase|sign/i,'conversion'],['What is CTR?',/click|impression/i,'ctr'],['How do I calculate CPC?',/click|cost/i,'cpc'],['What does CPA mean?',/action|acquisition|cost/i,'cpa'],['Can you explain ROAS?',/revenue|ad spend|advertis/i,'roas'],
['How should we approach email marketing?',/consent|email|segment|audience/i,'email'],['How should I plan social media?',/social|audience|content|goal/i,'social'],['Paid versus organic: what is the difference?',/paid|organic|advertis/i,'paid-organic'],
['Can you guarantee first place on Google?',/cannot|can’t|no one|guarantee|not guarantee/i,'guarantee'],['What changed in my traffic yesterday?',/data|access|connect|can’t|cannot|report|analytics/i,'live-data'],
['What is an SEO audit for Miik?',/audit|visibility|review/i,'named-info'],['Does checking Miik start an audit?',null,'ambiguous-info'],['What would you review on pelacase.com?',null,'url-question'],
];
const results=[];for(const[text,pattern,topic]of cases){try{const r=converse(text,'pela',customers,[],{});assert.equal(r.action,'reply','Question/help must not run');assert.doesNotMatch(r.text,/\bprototype\b/i);if(pattern)assert.match(r.text,pattern);if(['greeting','help'].includes(topic)){assert.doesNotMatch(r.text,/\bSEO\b|audit/i);assert.doesNotMatch(r.text,/not sure I.ve understood|say a little more|say more about/i)};results.push({topic,text,status:'passed',reply:r.text})}catch(e){results.push({topic,text,status:'failed',error:String(e)})}}
for(const text of['Run an SEO audit for Miik','Please conduct an SEO audit','Hi, audit Miik']){try{assert.equal(converse(text,'pela',customers,[],{}).action,'audit');results.push({text,status:'passed'})}catch(e){results.push({text,status:'failed',error:String(e)})}}
for(const text of['What is SEO?','What is a canonical URL?','How do I calculate ROAS?']){try{const r=converse(text,'pela',customers,[],{pending:'customer'});assert.equal(r.action,'reply');assert.doesNotMatch(r.text,/\bprototype\b/i);results.push({text,pending:'customer',status:'passed'})}catch(e){results.push({text,pending:'customer',status:'failed',error:String(e)})}}
await writeFile('qa/prompt-coverage-results.json',JSON.stringify(results,null,2));console.log(JSON.stringify({passed:results.filter(r=>r.status==='passed').length,failed:results.filter(r=>r.status==='failed')},null,2));if(results.some(r=>r.status==='failed'))process.exitCode=1;
