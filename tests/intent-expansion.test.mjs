import{test}from'node:test';import assert from'node:assert/strict';import{converse}from'../src/conversation.ts';const customers=[{id:'pela',name:'Pela',domain:'pelacase.com',aliases:['Pela']},{id:'miik',name:'Miik',domain:'miik.ca',aliases:['Miik']}];const fill=t=>t.replaceAll('{{1}}','example.org').replaceAll('{{2}}','Miik').replaceAll('{{3}}','second.example');const chat=(text,runs=[],memory={})=>converse(text,'pela',customers,runs,memory);const sites=r=>r.targets?.map(t=>t.site)||[r.site||customers.find(c=>c.id===r.customerId)?.domain];const running={id:'r',customerId:'pela',site:'example.org',startedAt:0,elapsedMs:0,stage:2,status:'running'};const states={fresh:[],running:[running],stopped:[{...running,status:'stopped'}],complete:[{...running,status:'complete',elapsedMs:21000}]};const safe=r=>{if(r.text)assert.doesNotMatch(r.text,/—|\bprototype\b|\{\{|\}\}|(?:^|[.!?]\s+)Tell me\b/)};const groups=[
  {
    "title": "Direct initiation with active or slot-filled site",
    "utterances": [
      "Run an SEO audit",
      "Can you do an SEO audit for {{2}}?",
      "Start an SEO audit",
      "Run an audit on our site"
    ]
  },
  {
    "title": "Explicit initiation with domain included",
    "utterances": [
      "Start an SEO audit on {{1}}",
      "Audit {{1}} for me please",
      "Run a site audit on {{1}} right now",
      "Kick off an SEO scan for {{2}}"
    ]
  },
  {
    "title": "Full health checkup phrasing",
    "utterances": [
      "Do a full SEO checkup on {{1}}",
      "Check the SEO health of {{1}}",
      "Run a complete SEO diagnostic on {{1}}"
    ]
  },
  {
    "title": "Report-oriented initiation",
    "utterances": [
      "Pull an SEO audit report for {{1}}",
      "Give me a quick SEO audit on {{1}}",
      "Generate an SEO report for {{2}}"
    ]
  },
  {
    "title": "Problem discovery and troubleshooting",
    "utterances": [
      "What's wrong with {{1}}?",
      "Show me what needs fixing on {{1}}",
      "Why is {{1}} underperforming in search?"
    ]
  },
  {
    "title": "Technical issue detection",
    "utterances": [
      "Find SEO issues on {{1}}",
      "Check if {{1}} has any technical SEO problems",
      "Scan {{1}} for broken links or indexing issues"
    ]
  },
  {
    "title": "Ranking and traffic opportunity discovery",
    "utterances": [
      "Why aren't my pages ranking?",
      "Spot quick wins for {{1}}'s search traffic",
      "Help me figure out why {{1}} isn't getting organic clicks"
    ]
  },
  {
    "title": "Baseline and readiness evaluation",
    "utterances": [
      "Is {{1}} set up well for search?",
      "Give me a baseline on {{1}}'s SEO",
      "How does {{1}} look from an SEO standpoint?"
    ]
  },
  {
    "title": "Pre-pitch and account review",
    "utterances": [
      "How can we improve search visibility for {{2}}?",
      "Review {{1}} before we pitch them",
      "Look over {{1}} for an upcoming client call"
    ]
  },
  {
    "title": "Audit scope and coverage inquiry",
    "utterances": [
      "What does an SEO audit check?",
      "What's included in the SEO audit?",
      "What areas do you analyze in an audit?"
    ]
  },
  {
    "title": "Audit duration and speed inquiry",
    "utterances": [
      "How long does an SEO audit take?",
      "How fast do I get the report?",
      "Will this audit take a long time?"
    ]
  },
  {
    "title": "Audit value and site-specific preview inquiry",
    "utterances": [
      "Is an SEO audit worth doing for {{2}}?",
      "What will you look at on {{1}}?",
      "Why should we run an audit on {{1}}?"
    ]
  },
  {
    "title": "Data integrity and hallucination check",
    "utterances": [
      "Do you invent findings if there's no data?",
      "Are these audit results real or simulated?",
      "Can I see what an audit covers before we start?"
    ]
  },
  {
    "title": "Progress and status check",
    "utterances": [
      "How's the audit going?",
      "What step are we on?",
      "Is the audit almost done?"
    ]
  },
  {
    "title": "Stopping or canceling an audit",
    "utterances": [
      "Stop the audit",
      "Cancel this audit",
      "Never mind, stop running the check"
    ]
  },
  {
    "title": "Opening, sharing, or downloading the report",
    "utterances": [
      "Open the audit report",
      "Download the report",
      "How do I share the audit results?"
    ]
  },
  {
    "title": "Summarizing audit findings",
    "utterances": [
      "Summarize the audit findings",
      "What did the audit find?",
      "Give me the highlights from the report"
    ]
  },
  {
    "title": "Multi-site audit request",
    "utterances": [
      "Audit {{1}} and {{3}} too",
      "Run SEO audits for both {{1}} and {{3}}",
      "Can you check {{1}} as well as {{3}}?"
    ]
  },
  {
    "title": "Declining or prohibiting an audit",
    "utterances": [
      "No, don't run an audit",
      "Skip the audit for now",
      "I don't want to start an audit yet"
    ]
  }
];
const directTitles=new Set(['Direct initiation with active or slot-filled site','Explicit initiation with domain included','Full health checkup phrasing','Report-oriented initiation','Technical issue detection','Multi-site audit request']);
for(const group of groups)test('Expansion: '+group.title,()=>{for(const template of group.utterances){const text=fill(template);if(directTitles.has(group.title)){const r=chat(text);assert.equal(r.action,'audit',text);safe(r);assert.doesNotMatch(r.text||'',/21\s*(?:sec|second)|takes? about|is complete|has completed/i,text);const expected=template.includes('{{1}}')?['example.org']:template.includes('{{2}}')?['miik.ca']:['pelacase.com'];if(template.includes('{{3}}'))expected.push('second.example');assert.deepEqual(new Set(sites(r)),new Set(expected),text);assert.equal(sites(r).length,expected.length,text);continue}
if(['Opening, sharing, or downloading the report','Summarizing audit findings'].includes(group.title)){for(const[state,runs]of Object.entries(states)){const r=chat(text,runs);assert.notEqual(r.action,'audit',state+' '+text);assert.notEqual(r.action,'stop',state+' '+text);safe(r);assert.ok(r.text,state+' '+text);if(state==='complete'){assert.match(r.text,/example.org/,text);assert.match(r.text,/report|audit|findings/i)}else assert.doesNotMatch(r.text,/audit.*(?:is|has|was) complete|report.*(?:is )?ready to (?:open|share|download)|found (?:broken|missing|issues)/i,state+' '+text)}continue}
if(group.title==='Progress and status check'){for(const[state,runs]of Object.entries(states)){const r=chat(text,runs);assert.equal(r.action,'reply',state+' '+text);safe(r);if(state==='running'){assert.match(r.text,/example.org/);assert.match(r.text,/step 3.*Running additional checks/i)}else if(state==='stopped')assert.match(r.text,/stopped/i);else if(state==='complete')assert.match(r.text,/complete/i);else assert.match(r.text,/no task|nothing.*running|not.*running/i)}continue}
if(group.title==='Stopping or canceling an audit'){const r=chat(text,[running]);assert.equal(r.action,'stop',text);safe(r);assert.equal(chat(text,[]).action,'reply',text);continue}
if(group.title==='Declining or prohibiting an audit'){const r=chat(text,[],{pending:'offer',targetId:'miik',pendingAudit:{kind:'audit',customerId:'miik'}});assert.equal(r.action,'reply',text);safe(r);assert.ok(!r.memory.pendingAudit);assert.equal(chat('sure',[],r.memory).action,'reply');continue}
// Diagnostic commands start; explanatory WHY/HOW/WHAT/IS formulations stay informational.
const command=/^(?:Show me|Spot |Give me a baseline|Review |Look over )/i.test(text);const r=chat(text);safe(r);assert.equal(r.action,command?'audit':'reply',text);if(command){const expected=template.includes('{{2}}')?'miik.ca':'example.org';assert.deepEqual(sites(r),[expected],text)}else{assert.ok(r.text,text);assert.doesNotMatch(r.text,/missed what|misunderstood|haven.t.*understood/i,text);const relevant={'Problem discovery and troubleshooting':/data|analytics|crawl|issue|performance|diagnos/i,'Ranking and traffic opportunity discovery':/rank|traffic|click|content|query|search/i,'Baseline and readiness evaluation':/search|SEO|crawl|site|baseline/i,'Pre-pitch and account review':/search|content|visibility|goal|review/i,'Audit scope and coverage inquiry':/crawl|analytics|health|content|links/i,'Audit duration and speed inquiry':/take|duration|progress|21|report/i,'Audit value and site-specific preview inquiry':/audit|scope|crawl|review/i,'Data integrity and hallucination check':/observations|report|data|crawl|analytics/i};if(relevant[group.title])assert.match(r.text,relevant[group.title],text);assert.doesNotMatch(r.text,/starting.*audit|I (?:found|detected|confirmed) (?:your|a|the) (?:broken|missing|indexing|penalty)/i,text);if(group.title==='Data integrity and hallucination check'){assert.doesNotMatch(r.text,/only report real audit results|have real findings|live findings from (?:this|the) run/i,text);if(/real or simulated/i.test(text)){assert.match(r.text,/public|website|report/i,text);assert.doesNotMatch(r.text,/same fixed PDF|progress is simulated/i,text)}if(/invent findings/i.test(text))assert.match(r.text,/don.t.*invent|do not.*invent|won.t.*invent|no.*invent|simulat|fixed|example/i,text)}}}});
test('Opening and summary use latest completed run rather than a newer running attempt',()=>{const old={...running,id:'old',site:'completed.example',status:'complete',elapsedMs:21000};const recent={...running,id:'new',site:'running.example',startedAt:30000};for(const text of['Open the audit report','Summarize the audit findings']){const r=chat(text,[old,recent]);assert.notEqual(r.action,'audit');assert.match(r.text,/completed.example/);assert.doesNotMatch(r.text,/running.example.*complete/i)}});
test('Completed-report summary states the deferred capability without substituting canned findings',()=>{for(const text of['Summarize the audit findings','What did the audit find?','Give me the highlights from the report']){const r=chat(text,states.complete);assert.notEqual(r.action,'audit');assert.match(r.text,/example.org/);assert.match(r.text,/summari[sz].*(?:not|isn.t|unavailable)|(?:can.t|cannot|not.*available).*summari[sz]/i,text);assert.doesNotMatch(r.text,/I (?:found|detected)|your (?:site|pages).*(?:broken|missing)|score.*\d/i)}});
test('Generic report request uses latest completion even when current dialogue focus is a newer running site',()=>{const old={...running,id:'old',site:'completed.example',status:'complete',elapsedMs:21000};const recent={...running,id:'new',site:'running.example',startedAt:30000};const focus=chat('Run an SEO audit on running.example',[old]);assert.equal(focus.action,'audit');for(const text of['Open the audit report','Download the report','Summarize the audit findings']){const r=chat(text,[old,recent],focus.memory);assert.notEqual(r.action,'audit');assert.match(r.text,/completed.example/,text);assert.doesNotMatch(r.text,/running.example.*(?:complete|still running)/i,text)}});
