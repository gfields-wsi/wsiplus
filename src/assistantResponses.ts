/** Participant-facing core replies. IDs also appear in CONVERSATIONAL-RESPONSES.md. */
export const assistantResponses = [
  {
    "id": "R001",
    "text": "I’ve stopped the task. Your progress is still here, and I’m ready when you need me.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 20,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R002",
    "text": "There’s no task running for {{1}}. I’m ready for our next task.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 20,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R003",
    "text": "Understood. I won’t start an audit.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 21,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R004",
    "text": "No problem. I’m here when you need me.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 22,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R005",
    "text": "I have {{1}} selected. I still need to identify the customer mentioned in your request so I use the right site.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 23,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R006",
    "text": "I’m ready to help. What result would you like?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 23,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R007",
    "text": "I’m here and ready to help. I hope your day is going well.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 25,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R008",
    "text": "Good to hear! I’m ready whenever you are.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 27,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R009",
    "text": "I’m WSI+, your digital marketing assistant. I can help you work through questions and tasks.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 28,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R010",
    "text": "I can guide us through an SEO audit, prospecting, outbound marketing, adding account context, and account summaries.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 29,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R011",
    "text": "Of course. How can I help?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 35,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R012",
    "text": "Of course. How can I help?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 36,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R013",
    "text": "Certainly. Can you remind me which task I should repeat?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 40,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R014",
    "text": "SEO means search engine optimization. It helps search engines understand your pages so people can find useful content through search.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 48,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R015",
    "text": "The audit takes about 21 seconds. I’ll show its progress and bring up the report when it’s ready.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 49,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R016",
    "text": "An SEO audit brings together checks of crawling, analytics, site health, content, links, authority, and benchmarks. I can guide us through that workflow.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 50,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R017",
    "text": "I’m reviewing {{3}}. We’re on step {{1}} of {{2}}: {{4}}.",
    "variables": [
      "activeStage(run)+1",
      "AUDIT_STAGES.length",
      "run.site",
      "AUDIT_STAGES[activeStage(run)]"
    ],
    "source": "src/conversation.ts",
    "line": 52,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R018",
    "text": "The audit for {{1}} is complete. The SEO Audit Report is ready to open, share, or download in this conversation.",
    "variables": [
      "last.site"
    ],
    "source": "src/conversation.ts",
    "line": 53,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R019",
    "text": "The audit for {{1}} has stopped. Your progress is still here, and we can begin a new task when you’re ready.",
    "variables": [
      "last.site"
    ],
    "source": "src/conversation.ts",
    "line": 53,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R020",
    "text": "There’s no task running for {{1}}. I’m ready for our next task.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 53,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R021",
    "text": "Unfortunately, that tool isn’t yet available. Can I help in any other way?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 60,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R023",
    "text": "We can use an SEO audit to review those areas for {{1}}. I can start it now if you’d like.",
    "variables": [
      "target.domain"
    ],
    "source": "src/conversation.ts",
    "line": 62,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R024",
    "text": "We can start with one goal and build from there. What would you like to achieve?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 63,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R026",
    "text": "I think I might have misunderstood. Can you maybe ask that in a different way?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 65,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R027",
    "text": "I can help with SEO for {{1}}. What would you like to achieve?",
    "variables": [
      "target.domain"
    ],
    "source": "src/conversation.ts",
    "line": 66,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R028",
    "text": "Sure thing. For which task?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 70,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R029",
    "text": "I haven’t quite understood “{{1}}”. What would a useful result look like?",
    "variables": [
      "excerpt"
    ],
    "source": "src/conversation.ts",
    "line": 72,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R031",
    "text": "I haven’t started another audit.",
    "variables": [],
    "source": "src/audit.ts",
    "line": 119,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R033",
    "text": "I’m ready to help with the next task.",
    "variables": [],
    "source": "src/audit.ts",
    "line": 149,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R034",
    "text": "Unfortunately, {{1}} isn’t yet available. Can I help in any other way?",
    "variables": [
      "action.label.toLowerCase()"
    ],
    "source": "src/App.tsx",
    "line": 304,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability, context and no unsolicited steering."
  },
  {
    "id": "R035",
    "text": "Hi! What are we working on today?",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 0,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability and no unsolicited steering."
  },
  {
    "id": "R036",
    "text": "Hello! I’m ready to help.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 0,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability and no unsolicited steering."
  },
  {
    "id": "R037",
    "text": "Hi there! I’m here whenever you’re ready.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 0,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability and no unsolicited steering."
  },
  {
    "id": "R038",
    "text": "You’re welcome. I’m glad I could help.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 0,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability and no unsolicited steering."
  },
  {
    "id": "R039",
    "text": "Happy to help.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 0,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability and no unsolicited steering."
  },
  {
    "id": "R040",
    "text": "I couldn’t download the report. You can still open it using the link below.",
    "variables": [],
    "source": "src/App.tsx",
    "line": 0,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability and no unsolicited steering."
  },
  {
    "id": "R041",
    "text": "The audit has stopped. I’m ready when you are.",
    "variables": [],
    "source": "src/AuditCards.tsx",
    "line": 0,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability and no unsolicited steering."
  },
  {
    "id": "R042",
    "text": "The audit is complete. I’m preparing the report.",
    "variables": [],
    "source": "src/AuditCards.tsx",
    "line": 0,
    "review": "Reviewed: grammar, warmth, helpful next step, accurate capability and no unsolicited steering."
  }
  ,{
    "id": "R043",
    "text": "No problem. We can take things at your pace.",
    "variables": [],
    "source": "src/conversation.ts",
    "line": 0,
    "review": "Acknowledges uncertainty without treating it as an error, directing the user or initiating a task."
  }
,
{
  "id": "R044",
  "text": "On it! I’m starting the SEO audit for {{1}} now. I’ll bring up the report when it’s ready.",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Reviewed for warmth, clear capability boundaries, context and non-directive wording."
},
{
  "id": "R045",
  "text": "On it! I’m starting a separate SEO audit for each site. I’ll bring up each report when it’s ready.",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Reviewed for warmth, clear capability boundaries, context and non-directive wording."
},
{
  "id": "R046",
  "text": "We can focus on {{1}}. Would you like me to run an SEO audit?",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Reviewed for warmth, clear capability boundaries, context and non-directive wording."
},
{
  "id": "R047",
  "text": "I may have missed what you meant. Could you say it another way?",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Reviewed for warmth, clear capability boundaries, context and non-directive wording."
},
{
  "id": "R048",
  "text": "I’m still having trouble following. What would you like to achieve?",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Reviewed for warmth, clear capability boundaries, context and non-directive wording."
},
{
  "id": "R049",
  "text": "I can’t connect to external accounts or retrieve live data from Google Analytics, Search Console, Ads, or a CRM here. If you share the figures you’re looking at, we can work through what they mean together.",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Reviewed for warmth, clear capability boundaries, context and non-directive wording."
},
{
  "id": "R050",
  "text": "That’s outside what I can help with as a digital marketing assistant. I can help with marketing questions and planning.",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Reviewed for warmth, clear capability boundaries, context and non-directive wording."
}
,
{
  "id": "R051",
  "text": "Is there a specific page on {{1}} you have in mind?",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Contextual follow-up for a partial SEO-topic match."
}
,
{
  "id": "R052",
  "text": "I’m glad I could help. Thank you for saying so!",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Warm acknowledgement of appreciation without steering or treating it as task consent."
}
,
{
  "id": "R053",
  "text": "Unfortunately, the {{1}} tool isn’t yet available. Can I help in any other way?",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Distinguishes unavailable audit tools from SEO without substituting a different action."
}
,
{
  "id": "R054",
  "text": "Which part would you like me to explain?",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Clarifies an unresolved short follow-up rather than inventing a topic."
}
,
{
  "id": "R055",
  "text": "Got it. We’ll use {{1}}.",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Acknowledges an explicit target correction without executing a task."
}
,
{
  "id": "R056",
  "text": "Here’s how they differ: {{1}} {{2}}",
  "variables": [],
  "source": "src/conversation.ts",
  "line": 0,
  "review": "Contrasts two recently discussed metric definitions without inventing data."
}
] as const;
export function assistantResponse(id:string,...values:unknown[]):string{
 const entry=assistantResponses.find(item=>item.id===id);
 if(!entry)throw new Error('Unknown response '+id);
 return entry.text.replace(/\{\{(\d+)\}\}/g,(_,index)=>String(values[Number(index)-1]??'')).replaceAll('—', ', ');
}
