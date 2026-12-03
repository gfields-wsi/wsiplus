import { auditDiscussionMessage } from './auditTopic.ts';
import { stripGreetingPrefix, isInformationalRequest, isAuditDecline, hasAuditExecutionIntent, hasUnresolvedWebsiteTarget } from './languageInput.ts';
import { assistantResponse } from './assistantResponses.ts';
export const AUDIT_STAGES = ['Checking website access','Reviewing pages','Running additional checks','Preparing findings','Generating report'] as const;
export type AuditRun = {
    id:string;customerId:string;site:string;startedAt:number;elapsedMs:number;
    status:'running'|'complete'|'partial'|'failed'|'stopped';
    stage?:number;pagesChecked?:number;requestedUrl?:string;reportUrl?:string;summary?:string;error?:string;limitations?:string[];
};
export function stageProgress(run:AuditRun,index:number):number {return run.status==='complete'||run.status==='partial'||index<(run.stage??0)?100:0;}
export function activeStage(run:AuditRun):number {return Math.min(AUDIT_STAGES.length-1,run.stage??0);}
type ServerJob={id:string;site:string;requestedUrl:string;status:AuditRun['status'];stage:number;pagesChecked:number;summary?:string;error?:string;limitations:string[];busy?:boolean};
export type AuditTransport=(action:string,body:Record<string,unknown>,owner:string,signal:AbortSignal)=>Promise<{job:ServerJob;token?:string}>;
const transport:AuditTransport=async(action,body,owner,signal)=>{
    const url=new URL('api/index.php',document.baseURI);url.searchParams.set('action',action);
    const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','X-Audit-Session':owner},body:JSON.stringify(body),signal,cache:'no-store'});
    let data;try{data=await response.json();}catch{throw Error('The audit service is unavailable. Please try again.');}
    if(!response.ok)throw Error(data.error||'The audit could not finish. Please try again.');return data;
};
function sessionKey():string {return Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');}
export class AuditStore {
    private runs:AuditRun[]=[];
    private listeners=new Set<()=>void>();
    private owner=sessionKey();
    private epoch=0;
    private requests=new Map<string,AbortController>();
    private jobs=new Map<string,{id:string;owner:string}>();
    private api:AuditTransport;
    constructor(api:AuditTransport=transport){this.api=api;}
    getSnapshot=()=>this.runs;
    subscribe=(listener:()=>void)=>{this.listeners.add(listener);return()=>this.listeners.delete(listener);};
    private update(id:string,patch:Partial<AuditRun>){this.runs=this.runs.map(r=>r.id===id?{...r,...patch}:r);this.listeners.forEach(l=>l());}
    startClock=()=>()=>{};
    start(customerId:string,site:string=customerId):AuditRun {
        const run:AuditRun={id:crypto.randomUUID(),customerId,site,requestedUrl:site,startedAt:Date.now(),elapsedMs:0,status:'running',stage:0,pagesChecked:0};
        this.runs=[...this.runs,run];this.listeners.forEach(l=>l());void this.execute(run,this.epoch,this.owner);return run;
    }
    private async execute(run:AuditRun,epoch:number,owner:string){
        const controller=new AbortController();this.requests.set(run.id,controller);
        let timeout:ReturnType<typeof setTimeout>|undefined;
        const request=async(action:string,body:Record<string,unknown>)=>{
            timeout=setTimeout(()=>controller.abort(),35000);
            try{return await this.api(action,body,owner,controller.signal);}finally{clearTimeout(timeout);}
        };
        try{
            let response=await request('create',{url:run.requestedUrl,clientId:run.id});
            const token=response.token;const id=response.job.id;
            if(epoch!==this.epoch||this.runs.find(r=>r.id===run.id)?.status!=='running'){void this.cancelRemote(id,owner);return;}
            this.jobs.set(run.id,{id,owner});
            let calls=0;
            while(epoch===this.epoch&&this.runs.find(r=>r.id===run.id)?.status==='running'){
                const job=response.job;let reportUrl: string|undefined;
                if((job.status==='complete'||job.status==='partial')&&token){const u=new URL('api/index.php',document.baseURI);u.search=new URLSearchParams({action:'report',id,token}).toString();reportUrl=u.href;}
                this.update(run.id,{site:job.site,requestedUrl:job.requestedUrl,status:job.status,stage:job.stage,pagesChecked:job.pagesChecked,summary:job.summary,error:job.error,limitations:job.limitations,reportUrl});
                if(job.status!=='running')break;
                if(++calls>80||Date.now()-run.startedAt>155000)throw Error('The audit exceeded its time limit. Please try again.');
                if(job.busy)await new Promise(r=>setTimeout(r,1000));
                response=await request('advance',{id});
            }
        }catch(e){
            if(epoch===this.epoch&&this.runs.find(r=>r.id===run.id)?.status==='running')this.update(run.id,{status:'failed',error:controller.signal.aborted?'The audit connection timed out. Please try again.':(e as Error).message});
            const job=this.jobs.get(run.id);if(job)void this.cancelRemote(job.id,job.owner);
        }finally{clearTimeout(timeout);this.requests.delete(run.id);}
    }
    private async cancelRemote(id:string,owner:string){const c=new AbortController();const timer=setTimeout(()=>c.abort(),5000);try{await this.api('cancel',{id},owner,c.signal);}catch{}finally{clearTimeout(timer);}}
    stop(customerId:string){for(const r of this.runs.filter(r=>r.customerId===customerId&&r.status==='running')){this.update(r.id,{status:'stopped'});const job=this.jobs.get(r.id);if(job)void this.cancelRemote(job.id,job.owner);this.requests.get(r.id)?.abort();}}
    reset=()=>{for(const r of this.runs.filter(r=>r.status==='running')){const job=this.jobs.get(r.id);if(job)void this.cancelRemote(job.id,job.owner);}this.epoch++;this.requests.forEach(c=>c.abort());this.requests.clear();this.jobs.clear();this.owner=sessionKey();this.runs=[];this.listeners.forEach(l=>l());};
}
/** Syntax guard only. The service independently checks DNS, access and redirects. */
export function isAuditUrl(value:string):boolean {
    if(!value||/[\s\\]/.test(value))return false;
    try {
        const u=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value)?value:'https://'+value);
        return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password&&
            (!u.port||u.port==='80'||u.port==='443')&&
            /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(u.hostname)&&
            !/\.(?:local|localhost|internal|invalid|test)$/i.test(u.hostname);
    }catch{return false;}
}

/** Keep an explicit URL's scheme, host and case-sensitive path when routing resolves its customer. */
export function requestedAuditUrl(request:string,fallback:string):string {
    const matches=request.match(/(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?::\d+)?(?:[/?#][^\s<>"',;)]*)?/gi)||[];
    const host=(v:string)=>{try{return new URL(/^https?:/i.test(v)?v:'https://'+v).hostname.toLowerCase().replace(/^www\./,'');}catch{return '';}};
    return matches.length===1?matches[0]:matches.find(m=>host(m)===host(fallback))||fallback;
}

export type AuditIntent = {
    kind: 'audit';
    customerId: string;
    site?: string;
    targets?: {customerId:string;site:string}[];
} | {
    kind: 'clarify';
    text: string;
    reason?: 'request' | 'target' | 'declined' | 'unsupported';
};
export type RoutingCustomer = {
    id: string;
    domain: string;
    name?: string;
    aliases?: readonly string[];
    domainAliases?: readonly string[];
};
function normalizeWords(value: string): string { return value.normalize('NFKD').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' '); }
function customerNames(customer: RoutingCustomer): string[] { return [...new Set([customer.name, customer.domain.split('.')[0], ...(customer.aliases || [])].filter((name): name is string => !!name).flatMap(name => { const normalized = normalizeWords(name); return [normalized, normalized.replaceAll(' ', '')]; }))]; }
/** Resolve the requested tool before interpreting remaining words as a site. */
export function unsupportedAuditType(text:string, customers:readonly RoutingCustomer[]=[]):string|undefined {
    // Strip URL tokens so their hostnames can never name a tool.
    const withoutUrls=stripGreetingPrefix(text).text.toLowerCase().replace(/https?:\/\/[^\s]+|\b(?:[a-z0-9-]+\.)+[a-z]{2,}(?:[/?#][^\s]*)?/gi,'');
    const action=withoutUrls.split(/\b(?:for|on|of)\b/)[0];
    const types:[string,string][]=[
        ['(?:agentic|ai)[ -]+commerce','Agentic Commerce Audit'],
        ['(?:e[ -]?commerce|commerce)','Commerce Audit'],
        ['(?:accessibility|wcag)','Accessibility Audit'],
        ['(?:cyber[ -]?security|security|penetration)','Security Audit'],
        ['(?:privacy|gdpr|compliance)','Compliance Audit'],
        ['(?:financial|finance|accounting)','Financial Audit'],
        ['(?:social[ -]+media|social)','Social Media Audit'],
        ['(?:ppc|paid[ -]+search|advertising|google ads)','Advertising Audit'],
        ['(?:conversion|cro)','Conversion Audit'],
        ['(?:email(?:[ -]+marketing)?)','Email Marketing Audit'],
        ['brand','Brand Audit'],['content','Content Audit'],['(?:ux|usability)','Usability Audit'],
    ];
    for(const [type,label] of types){
        if(new RegExp('\\b'+type+'\\s+(?:(?:readiness|performance|strategy)\\s+)?audits?\\b').test(action)||
           new RegExp('\\baudits?\\s+of\\s+(?:an?\\s+)?'+type+'\\b').test(withoutUrls))return label;
    }
    // An unfamiliar modifier before “audit” names a requested audit type,
    // not a target. Explicit for/on/of targets are parsed separately.
    const typed=action.match(/\b(?:run|conduct|perform|start|do)\s+(.+?)\s+audits?\b/);
    if(typed&&!isInformationalRequest(text)){
        let qualifier=normalizeWords(typed[1]);
        for(const customer of customers)for(const name of customerNames(customer))qualifier=(' '+qualifier+' ').replaceAll(' '+name+' ',' ').trim();
        qualifier=qualifier.replace(/\b(?:a|an|the|another|new|same|my|our|this|current|selected|customer|account|site|website|seo|search|engine|optimization|optimisation|technical|quick|full|complete|comprehensive|thorough|basic|detailed|please|me|us)\b/g,' ').replace(/\s+/g,' ').trim();
        if(qualifier)return qualifier.replace(/\b\w/g,char=>char.toUpperCase())+' Audit';
    }
}
export function parseAuditIntent(text: string, selectedId: string, customers: readonly RoutingCustomer[]): AuditIntent {
    const clean = stripGreetingPrefix(text).text.toLowerCase().replace(/\bas well as\b/g,'and').replace(/\s+to\s+(?:check|review|assess|inspect|find|identify|evaluate)\b[\s\S]*$/,'').replace(/\s+(?:including|covering|focusing on|for)\s+(?:duplicate content|broken links|structured data|schema markup|core web vitals|indexing|redirects?|redirect chains|internal links)\b[\s\S]*$/,'');
    const clarify = (message = assistantResponse('R033'), reason: 'request' | 'target' | 'declined' | 'unsupported' = 'request'): AuditIntent => ({ kind: 'clarify', text: message, reason });
    if (isAuditDecline(text)||/\b(?:cancel|stop|not now)\b/.test(clean))
        return clarify(assistantResponse('R031'), 'declined');
    const unsupported=unsupportedAuditType(text,customers);
    if(unsupported)return clarify(assistantResponse('R053',unsupported),'unsupported');
    if(isInformationalRequest(text))return clarify(assistantResponse('R033'));
    const domainPattern = /\b(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?=[:/#\s?!,;)'’]|$|\.(?:\s|$))(?::\d+)?(?:[/?#][^\s<>"',;)]*)?/gi;
    const matches = [...clean.matchAll(domainPattern)];
    const domains = matches.map(match => { try {
        return new URL(/^https?:/.test(match[0]) ? match[0] : 'https://' + match[0]).hostname.replace(/^www\./, '');
    }
    catch {
        return '';
    } });
    const targets = new Set<string>();
    const externalSites = new Set<string>();
    for (const domain of domains) {
        const customer = customers.find(c => [c.domain, ...(c.domainAliases || [])].some(base => domain === base || domain.endsWith('.' + base)));
        if (customer)
            targets.add(customer.id);
        else
            externalSites.add(domain);
    }
    const nonDomains = normalizeWords(clean.replace(domainPattern, ' '));
    for (const customer of customers) {
        const aliases = customerNames(customer);
        if (aliases.some(name => (' ' + nonDomains + ' ').includes(' ' + name + ' ')))
            targets.add(customer.id);
    }
    if(hasUnresolvedWebsiteTarget(text)&&!targets.size&&!externalSites.size)return clarify(auditDiscussionMessage('differentTarget'),'target');
    const bareUrl = matches.length > 0 && normalizeWords(clean.replace(domainPattern, ' ')) === '';
    const repeatIntent = /^(?:please\s+)?(?:(?:run|try|do|start)(?:\s+(?:it|that|this))?\s+(?:again|once more)|again)[.!?]*$/.test(clean);
    const intent = repeatIntent || (hasAuditExecutionIntent(text)&&(targets.size>0||externalSites.size>0||/\b(?:seo|search|website|site)\b/.test(clean))) || /\b(?:audits?|seo|scan|analy[sz]e|assess|evaluate)\b/.test(clean) || /\b(?:check|review|look at)\b/.test(clean) && (/\b(?:site|website|search|visibility|ranking|rankings|optimization|optimisation)\b/.test(clean) || targets.size > 0 || externalSites.size > 0);
    const namedSeoShortcut=/^seo\s+/.test(clean)&&customers.some(customer=>customerNames(customer).includes(normalizeWords(clean.replace(/^seo\s+/,''))));
    if ((!intent||(!hasAuditExecutionIntent(text)&&!namedSeoShortcut)) && !bareUrl)
        return clarify(assistantResponse('R033'));
    // Consume known names before validating leftover explicit targets; never drop an unknown second brand.
    let remainder = nonDomains.replace(/(\b(?:for|on|of)\s+)(.*)/,(_,prefix,target)=>prefix+target.replace(/\bnow\b/g,'targetwordnow'));
    const knownNames = customers.flatMap(customerNames).sort((a, b) => b.length - a.length);
    for (const name of knownNames)
        remainder = (' ' + remainder + ' ').replaceAll(' ' + name + ' ', ' ').trim();
    let unexplained = remainder.replace(/\b(?:i|we|us|am|m|d|will|like|want|need|to|have|get|give|looking|really|please|could|can|may|would|you|me|help|conduct|perform|run|start|an?|the|seo|audits?|scan|check|review|analyze|analyse|assess|evaluate|carry|out|mind|running|conducting|performing|starting|of|for|on|my|our|current|selected|this|site|website|customer|account|search|engine|optimization|optimisation|visibility|rankings?|again|another|new|now|thanks|same|that|one|once|more|try|do|it|and|also|then|with|look|at|its|s|quick|full|complete|comprehensive|thorough|basic|detailed|technical|find|identify|issues|problems|opportunities|recommendations|improvements|performance|content|links|structure|health|backlinks|generate|create|provide|send|report|reports|result|results|about|is|are|homepage|kick|off|scan|checkup|diagnostic|pull|right|too|both|spot|wins|fixing)\b/g, ' ').trim();
    unexplained=unexplained.replace(/\btargetwordnow\b/g,'now');
    if(unexplained&&(targets.size||externalSites.size)&&!/\b(?:and|also|plus)\b/.test(remainder))unexplained='';
    // Named customers and arbitrary websites are valid audit targets. No connection is required.
    const resolved = [...targets].map(id=>({customerId:id,site:customers.find(customer=>customer.id===id)!.domain}));
    externalSites.forEach(site=>resolved.push({customerId:selectedId,site}));
    if (unexplained) {
        const label=unexplained.replace(/\s+/g,' ').trim();
        const originalLabel=text.match(new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'))?.[0]||label;
        resolved.push({customerId:selectedId,site:originalLabel});
    }
    if (resolved.length>1)return {kind:'audit',customerId:selectedId,targets:resolved};
    if (resolved.length===1) {
        const target=resolved[0];
        return externalSites.has(target.site)||unexplained?{kind:'audit',customerId:target.customerId,site:target.site}:{kind:'audit',customerId:target.customerId};
    }
    return { kind: 'audit', customerId: selectedId };
}
