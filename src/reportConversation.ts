import type { AuditRun } from './audit.ts';
/** Named template fields prevent site, stage and step values being interchanged. */
export const reportMessages={
 progress:'I’m reviewing {site}. We’re on step {step} of {total}: {stage}.',
 guidance:'Once an audit finishes, its SEO Audit Report card lets you open, share, or download the PDF.',
 missing:'There isn’t a completed report for {site} yet.',
 running:'The audit for {site} is still running. I’ll bring up the report when it’s ready.',
 stopped:'The audit for {site} was stopped, so that attempt didn’t produce a report.',
 open:'I’m opening the completed SEO Audit Report for {site}.',
 download:'I’m downloading the completed SEO Audit Report for {site}.',
 share:'I’m opening the sharing options for the completed SEO Audit Report for {site}.',
 ready:'The completed SEO Audit Report for {site} is ready to open, share, or download in this conversation.',
 integrity:'I review public website pages and generate a new report from the observations collected. The report explains any checks that were unavailable. I do not invent findings.',
 summary:'Report summarization isn’t available yet for {site}. The full report can be opened from its card.',
} as const;
export type ReportFields={site?:string;step?:number;total?:number;stage?:string};
export function reportMessage(id:keyof typeof reportMessages, fields:ReportFields={}):string{
 return reportMessages[id].replace(/\{(\w+)\}/g,(_,name)=>{const value=fields[name as keyof ReportFields];if(value===undefined)throw new Error('Missing report field '+name);return String(value)});
}
export type ReportRequest='open'|'download'|'share'|'summary'|'guidance';
export function reportRequest(text:string):ReportRequest|undefined{
 if(!/\b(?:report|results?|findings|highlights|audit pdf)\b/i.test(text)&&!/^(?:what did|what has) (?:the |this )?audit (?:find|show|reveal)/i.test(text))return;
 if(/^(?:(?:can|could|would|will) you (?:please )?|please )?(?:summari[sz]e|give (?:me|us) (?:the )?highlights|show (?:me|us) (?:the )?highlights)\b/i.test(text)||/^(?:what did|what has) (?:the |this )?audit (?:find|show|reveal)/i.test(text))return 'summary';
 if(/^(?:(?:can|could|would|will) you (?:please )?|please )?(?:open|show|display)(?: (?:me|us))? (?:the |my |this |latest |completed |seo )*(?:audit )?report\b/i.test(text))return 'open';
 if(/^(?:(?:can|could|would|will) you (?:please )?|please )?download\b/i.test(text))return 'download';
 if(/^(?:(?:can|could|would|will) you (?:please )?|please )?share\b/i.test(text))return 'share';
 if(/\b(?:how|can i|could i|where)\b.*\b(?:share|send|hand|open|download|export)\b/i.test(text))return 'guidance';
}
export function selectReportRun(runs:readonly AuditRun[], site:string, ownerId:string):AuditRun|undefined{
 const matching=runs.filter(run=>run.site===site||run.requestedUrl===site||(!site&&run.customerId===ownerId));
 return matching.filter(run=>run.status==='complete'||run.status==='partial').at(-1)||matching.at(-1);
}
