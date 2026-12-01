import{test}from'node:test';import assert from'node:assert/strict';import{converse}from'../src/conversation.ts';const customers=[{id:'pela',name:'Pela',domain:'pelacase.com',aliases:['Pela']},{id:'miik',name:'Miik',domain:'miik.ca',aliases:['Miik']}];const chat=(text,memory={})=>converse(text,'pela',customers,[],memory);const safe=r=>{assert.equal(r.action,'reply');assert.doesNotMatch(r.text,/—|\bprototype\b|\bTell me\b|(?:^|[.!?]\s+)(?:Tell me|Try |Keep |Check |Use |Please provide)/);assert.doesNotMatch(r.text,/21\s*(?:seconds?|sec)|I (?:found|detected|confirmed)|would you like.*audit|want me to run.*audit|start.*audit.*now/i)};
const groups=[
  {
    "title": "P043 - How often to run an audit",
    "utterances": [
      "How often should I run an SEO audit?",
      "Is one SEO audit enough?",
      "When should we re-audit the site?"
    ],
    "pattern": "cadence|quarter|regular|migration|redesign|change|schedule|frequency"
  },
  {
    "title": "P044 - Interpreting audit results and quick wins",
    "utterances": [
      "What should I fix first from the audit?",
      "How do I prioritize audit issues?",
      "What are the biggest quick wins?"
    ],
    "pattern": "priorit|index|crawl|impact|important"
  },
  {
    "title": "P045 - Audit impact on live site",
    "utterances": [
      "Will running an audit break or slow down my website?",
      "Does an SEO audit change anything on our site?"
    ],
    "pattern": "read.only|simulat|change|live|load"
  },
  {
    "title": "P046 - Small site audit value",
    "utterances": [
      "Do small websites really need an SEO audit?",
      "We only have 10 pages, is an audit worth it?"
    ],
    "pattern": "small|page|useful|foundation"
  },
  {
    "title": "P047 - Why audit scores vary across tools",
    "utterances": [
      "Why does this score differ from another SEO tool?",
      "Another tool gave us a different health score"
    ],
    "pattern": "score|weight|different|tool"
  },
  {
    "title": "P048 - Broken links and 404 errors",
    "utterances": [
      "How do I fix broken links?",
      "Our audit found 404 errors, what should we do?",
      "Are 404 pages bad for SEO?"
    ],
    "pattern": "404|broken|redirect|missing"
  },
  {
    "title": "P049 - Redirect chains and loops",
    "utterances": [
      "What is a redirect chain?",
      "Why do redirect loops matter?",
      "How many redirects is too many?"
    ],
    "pattern": "chain|loop|redirect|destination"
  },
  {
    "title": "P050 - Orphan pages",
    "utterances": [
      "What are orphan pages?",
      "Why does the audit say we have unlinked pages?"
    ],
    "pattern": "orphan|internal link|unlinked"
  },
  {
    "title": "P051 - Accidental noindex or staging blocks",
    "utterances": [
      "What does accidental noindex mean?",
      "We just launched our redesigned site and traffic vanished",
      "Our staging settings carried over"
    ],
    "pattern": "noindex|staging|launch|block"
  },
  {
    "title": "P052 - HTTP status codes (200, 301, 404, 410, 5xx)",
    "utterances": [
      "What do 301, 404, and 500 errors mean in an audit?",
      "What is a 5xx server error?"
    ],
    "pattern": "200|301|404|410|5xx|server"
  },
  {
    "title": "P053 - HTTPS and mixed content security",
    "utterances": [
      "What is mixed content?",
      "Why is HTTPS part of an SEO audit?",
      "Our site shows a not secure warning"
    ],
    "pattern": "HTTPS|mixed|HTTP|encrypt|certificate"
  },
  {
    "title": "P054 - JavaScript rendering issues",
    "utterances": [
      "Can Google read JavaScript websites?",
      "Why is Google missing content loaded by JavaScript?"
    ],
    "pattern": "JavaScript|render|HTML"
  },
  {
    "title": "P055 - Thin content",
    "utterances": [
      "What is thin content?",
      "How do I fix pages with low word count?"
    ],
    "pattern": "thin|useful|word|content"
  },
  {
    "title": "P056 - Duplicate content",
    "utterances": [
      "How do I fix duplicate content?",
      "Is duplicate content a Google penalty?"
    ],
    "pattern": "duplicate|canonical|redirect"
  },
  {
    "title": "P057 - Keyword cannibalization",
    "utterances": [
      "What is keyword cannibalization?",
      "Why are two of my pages competing for the same search?"
    ],
    "pattern": "cannibali|intent|competing|overlap"
  },
  {
    "title": "P058 - Heading hierarchy (H1, H2, H3)",
    "utterances": [
      "Do H1 tags matter for SEO?",
      "Can a page have more than one H1?",
      "How should I structure headings?"
    ],
    "pattern": "heading|H1|H2|structure"
  },
  {
    "title": "P059 - Image optimization and alt text",
    "utterances": [
      "Do images affect SEO?",
      "What is image alt text?",
      "How do I optimize images for search?"
    ],
    "pattern": "image|alt|WebP|AVIF"
  },
  {
    "title": "P060 - Internal linking strategy",
    "utterances": [
      "How do internal links help SEO?",
      "What anchor text should I use for internal links?"
    ],
    "pattern": "internal link|anchor"
  },
  {
    "title": "P061 - Mobile-first indexing and usability",
    "utterances": [
      "What is mobile-first indexing?",
      "Why does my desktop site look fine while mobile SEO fails?"
    ],
    "pattern": "mobile|indexing"
  },
  {
    "title": "P062 - Structured data and schema markup",
    "utterances": [
      "What is schema markup?",
      "Do I need structured data for SEO?",
      "How do I get rich snippets on Google?"
    ],
    "pattern": "schema|structured|rich"
  },
  {
    "title": "P063 - AI search visibility and AI Overviews (GEO)",
    "utterances": [
      "How do I show up in Google AI Overviews?",
      "What is GEO or AI search optimization?",
      "Should I block GPTBot in robots.txt?"
    ],
    "pattern": "AI|GEO|GPTBot|training|crawler"
  },
  {
    "title": "P064 - Core Web Vitals thresholds (LCP, INP, CLS)",
    "utterances": [
      "What is a good Core Web Vitals score?",
      "What do LCP, INP, and CLS targets look like?"
    ],
    "pattern": "2.5|200|0.1"
  },
  {
    "title": "P065 - Toxic backlinks and disavow",
    "utterances": [
      "Should I disavow spammy backlinks?",
      "Our audit found weird links pointing to us, are we in trouble?"
    ],
    "pattern": "disavow|manual action|spam|link"
  },
  {
    "title": "P066 - Content freshness and updating old posts",
    "utterances": [
      "Should I delete old blog posts or update them?",
      "Does updating old content help SEO?"
    ],
    "pattern": "old|update|fresh|content"
  },
  {
    "title": "P067 - Local NAP consistency",
    "utterances": [
      "What is NAP consistency in local SEO?",
      "Why does our address format matter across directories?"
    ],
    "pattern": "Name.*Address.*Phone|NAP|business.*detail"
  },
  {
    "title": "P068 - Sharing and acting on the audit report",
    "utterances": [
      "Can I share this SEO audit with my client or developer?",
      "How do I export the audit report?"
    ],
    "pattern": "share|download|report|export"
  }
];
for(const group of groups)test(group.title+' exact supplied utterances stay informational with specific topic',()=>{for(const text of group.utterances){const first=chat(text);safe(first);assert.match(first.text,new RegExp(group.pattern,'i'),text);assert.ok(first.memory.topic,text+' has specific topic');for(const memory of[{pending:'offer',targetId:'miik'},{pending:'offer',targetId:'miik',pendingAudit:{kind:'audit',customerId:'miik'}}]){const pending=chat(text,memory);safe(pending);assert.equal(pending.memory.topic,first.memory.topic,text+' precedence with old offer')}const more=chat('tell me more',first.memory);safe(more);assert.equal(more.memory.topic,first.memory.topic,text+' follow-up topic')}});
test('Specific expanded topics precede broad prior topics',()=>{for(const[a,b]of[['How do I fix duplicate content?','What is a canonical URL?'],['What is a good Core Web Vitals score?','What are Core Web Vitals?'],['Should I disavow spammy backlinks?','What are backlinks?'],['What is NAP consistency in local SEO?','What is local SEO?'],['How do I show up in Google AI Overviews?','What is SEO?']])assert.notEqual(chat(a).memory.topic,chat(b).memory.topic,a)});
test('Explicit SEO task with expanded-topic vocabulary still starts its selected target',()=>{for(const text of['Run an SEO audit for Miik to check broken links','Run an SEO audit on example.org including structured data','Audit Miik for duplicate content']){const r=chat(text);assert.equal(r.action,'audit',text);assert.ok(!r.targets,text+' no phantom scope targets');if(text.includes('Miik'))assert.equal(r.customerId,'miik',text);if(text.includes('example.org'))assert.equal(r.site,'example.org')}});
test('Expanded responses avoid draft factual overclaims',()=>{assert.doesNotMatch(chat('Will running an audit break or slow down my website?').text,/won.t.*slow.*visitors|completely.*no.*load|not at all/i);assert.doesNotMatch(chat('What is a redirect chain?').text,/dilut.*(?:link|signal)/i);assert.doesNotMatch(chat('Can a page have more than one H1?').text,/must.*one H1|only one H1|more than one.*penalt/i);assert.doesNotMatch(chat('Should I block GPTBot in robots.txt?').text,/always allow|must allow|keep.*bots allowed/i)});
test('Core Web Vitals target answer covers all three metrics and values',()=>{const r=chat('What do LCP, INP, and CLS targets look like?');safe(r);for(const pattern of[/LCP/i,/INP/i,/CLS/i,/2\.5/,/200/,/0\.1/])assert.match(r.text,pattern)});
