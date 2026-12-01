import {stripGreetingPrefix} from './languageInput.ts';
/** Topic evidence rescues relevant discussion; it never authorises execution. */
export function auditTopicEvidence(value:string){
 const text=stripGreetingPrefix(value).text.toLowerCase().replace(/[’]/g,"'").replace(/\ba\s+seo\b/g,'an seo').replace(/\b(?:seo auditing|seo audits|site checkups?|seo checks?|seo scans?)\b/g,'seo audit');
 const direct=(/\baudits?\b/.test(text)&&/\b(?:client|customer|prospect|site|website)\b/.test(text))||/\b(?:seo audit|site audit|audit(?:ing)? (?:their|my|our|the|this) (?:site|website))\b/.test(text);
 const diagnostic=/\b(?:what(?:'s| is) wrong|not ranking|aren't ranking|traffic.*(?:drop|down|fall)|not showing up on google|technical seo|broken links|indexing issues|quick wins|look over)\b/.test(text);
 const framing=/\b(?:client|customer|prospect|website|domain|homepage|search visibility|organic traffic|google)\b|(?:[a-z0-9-]+\.)+[a-z]{2,}\b/.test(text);
 const narrative=/\b(?:client|customer|prospect)\b/.test(text)||/^(?:we're|we are|i am|i'm) (?:thinking|considering)\b/.test(text);
 const preCall=/\b(?:client|prospect) (?:call|meeting)\b|\b(?:call|meeting).*\b(?:client|prospect)\b/.test(text);
 return {preCall,score:(direct?3:diagnostic?2:0)+(framing?1:0),direct,diagnostic,narrative};
}
export const auditDiscussionMessages={
 narrative:'I can help with that. Would you like me to explain what an SEO audit involves?',
 prep:'I can help you prepare for the client call. What would you like to achieve in the meeting?',
 diagnostic:'We can investigate the traffic change by comparing dates, channels, pages, and tracking. That can help us distinguish a search visibility issue from a change in demand or measurement. I can help you work through the evidence.',
 target:'Which website should I run the audit on?',
 differentTarget:'Certainly. Which website?',
 site:'Got it. We’re discussing the SEO audit for {site}.',
 topic:'An SEO audit reviews crawling, analytics, site health, content, links, authority, and benchmarks.',
 choose:'Would you like me to explain what an SEO audit involves?',
} as const;
export function auditDiscussionMessage(id:keyof typeof auditDiscussionMessages,site?:string){return auditDiscussionMessages[id].replace('{site}',site||'the client’s website')}
