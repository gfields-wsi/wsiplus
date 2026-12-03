import {auditTopicEvidence,auditDiscussionMessage} from './auditTopic.ts';
import { reportMessage, reportRequest, selectReportRun } from './reportConversation.ts';
import { followupIntent, questionParts, questionPurpose, type QuestionPurpose } from './dialogue.ts';
import { stripGreetingPrefix, isInformationalRequest, resolveAuditReference, isAuditDecline, hasAuditExecutionIntent, hasUnresolvedWebsiteTarget } from './languageInput.ts';
import { assistantResponse, assistantResponses } from './assistantResponses.ts';
import { findPromptCard, promptCards, normalisePrompt } from './promptLibrary.ts';
import { AUDIT_STAGES, activeStage, isAuditUrl, requestedAuditUrl, parseAuditIntent, unsupportedAuditType } from './audit.ts';
import type { AuditRun, RoutingCustomer } from './audit.ts';
type PendingAudit = Extract<ReturnType<typeof parseAuditIntent>,{kind:'audit'}>;
type UnmatchedTurn={utterance:string;site:string;precedingResponse?:string};
export type ConversationMemory = {questionPurpose?:QuestionPurpose;auditDiscussion?:{needsTarget:boolean;actionRequested:boolean;awaitingExplanation?:boolean};recentTopics?:string[];topicFamily?:'audit';misses?:number;lastResponseId?:string;unmatched?:UnmatchedTurn[];pendingAudit?:PendingAudit;pending?: 'offer'|'customer'|'goal';turn?:number;targetId?:string;topic?:string;site?:string};
export type ConversationResult = {action:'reply'|'stop';text:string;memory:ConversationMemory}|{action:'report';operation:'open'|'download'|'share';runId:string;text:string;memory:ConversationMemory}|{action:'audit';text?:string;customerId:string;site?:string;targets?:{customerId:string;site:string}[];memory:ConversationMemory};
export function converse(value:string, selectedId:string, customers:readonly RoutingCustomer[], runs:readonly AuditRun[], memory:ConversationMemory={},compoundDepth=0):ConversationResult{
 const raw=value.trim(); let request=stripGreetingPrefix(raw).text.replace(/^(?:thanks(?: a lot| for (?:all )?your help)?|thank you(?: very much| for (?:all )?your help)?|you (?:were|are|have been) (?:very |really |so )?helpful|you've been (?:very |really |so )?helpful)[,;.!\s]+(?:now\s+)?(?=(?:please\s+)?(?:audit|run|conduct|perform|start|check|can|could)\b)/i,''); request=resolveAuditReference(request,memory); const clean=request.toLowerCase().replace(/[’]/g,"'").replace(/what's\b/g,'what is').replace(/[!?.,]+$/g,'').trim();
 // Answer each informational clause against the context produced by the prior one.
 const parts=questionParts(request);
 if(compoundDepth===0&&isInformationalRequest(request)&&parts.length>1){
  let context=memory;const answers:string[]=[];
  for(const part of parts){const result=converse(part,selectedId,customers,runs,context,1);if(result.action!=='reply')break;answers.push(result.text);context=result.memory;}
  if(answers.length===parts.length){const focused=answers.map((answer,index)=>index<answers.length-1?answer.replace(/(?:^|(?<=[.!])\s+)[^.!?]*\?/g,'').trim():answer).filter(Boolean);return {action:'reply',text:focused.join('\n\n'),memory:{...context,turn:(memory.turn||0)+1}};}
 }
 const customer=customers.find(c=>c.id===selectedId)!;
 const current=runs.filter(r=>r.customerId===selectedId),running=current.filter(r=>r.status==='running');
 const normalized=clean.replace(/[^a-z0-9]+/g,' ').trim();
 const correction=request.match(/^(?:actually[, ]+)?(?:i meant|we meant|use)\s+(.+?)(?:\s+(?:rather than|instead of|not)\s+.+)?[.!?]*$/i);
 const entityText=correction?.[1]||request;
 const domains=[...entityText.matchAll(/\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b/gi)].map(match=>match[0].toLowerCase().replace(/^www\./,'')).filter(domain=>! /\.(?:txt|xml|json|js|css|html)$/.test(domain));
 const named=customers.filter(c=>[c.name,...(c.aliases||[])].filter(Boolean).some(name=>(' '+(correction?entityText.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim():normalized)+' ').includes(' '+name!.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' '))||domains.some(d=>[c.domain,...(c.domainAliases||[])].some(base=>d===base||d.endsWith('.'+base))));
 const invalidTarget=domains.some(d=>!customers.some(c=>[c.domain,...(c.domainAliases||[])].some(base=>d===base||d.endsWith('.'+base))))||named.length>1;
 const target=(!invalidTarget&&named.length===1?named[0]:customers.find(c=>c.id===memory.targetId))||customer;
 let known=findPromptCard(request);
 const purpose=questionPurpose(request);
 let framed=false;
 const auditSubject=/\b(?:seo\s+audits?|audits?)\b/i.test(request)||memory.topicFamily==='audit';
 // Refine broad topic matches using the question's actor and purpose. Specific
 // SEO questions retain their own answers; information cannot authorize a run.
 if(purpose&&auditSubject&&!hasAuditExecutionIntent(request)&&!unsupportedAuditType(request,customers)&&(!known||['audit-scope','audit-help','audit-start-guide','capabilities'].includes(known.id))){
  const purposeTopic={definition:'audit-scope',scope:'audit-scope','assistant-workflow':'audit-help','user-steps':'audit-start-guide'}[purpose];
  known=promptCards.find(card=>card.id===purposeTopic);framed=true;
 }
 const next={turn:(memory.turn||0)+1,misses:0,unmatched:memory.unmatched};
 const reply=(text:string,pending?:ConversationMemory['pending']):ConversationResult=>({action:'reply',text:text.replaceAll('—', ', '),memory:{...next,questionPurpose:purpose||memory.questionPurpose,auditDiscussion:memory.auditDiscussion,topic:memory.topic,recentTopics:memory.recentTopics,topicFamily:memory.topicFamily,targetId:memory.targetId,site:memory.site,lastResponseId:assistantResponses.find(item=>new RegExp('^'+item.text.split(/\{\{\d+\}\}/).map(part=>part.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('[\\s\\S]*')+'$').test(text))?.id,pending,...(pending==='offer'||pending==='goal'?{targetId:target.id,site:memory.site,...(memory.pendingAudit?{pendingAudit:memory.pendingAudit}:{})}:{})}});
 const askForUrl=():ConversationResult=>{
  const result=reply('Certainly. Can you share the URL (like example.com)?');
  result.memory.topic='audit-scope';result.memory.topicFamily='audit';
  result.memory.site=undefined;result.memory.targetId=undefined;
  delete result.memory.pendingAudit;delete result.memory.pending;
  result.memory.auditDiscussion={needsTarget:true,actionRequested:true};return result;
 };
 const validTarget=(site:string)=>isAuditUrl(site)&&isAuditUrl(requestedAuditUrl(raw,site))&&
  (raw.match(/\b[a-z][a-z0-9+.-]*:\/\/[^\s<>"',;)]*/gi)||[]).every(isAuditUrl);
 const audit=(customerId:string,site?:string):ConversationResult=>{
  const resolved=site||customers.find(c=>c.id===customerId)!.domain;
  if(!validTarget(resolved))return askForUrl();
  return {action:'audit',customerId,text:assistantResponse('R044',resolved),...(site?{site}:{}),memory:{...next,topic:'audit-scope',topicFamily:'audit',targetId:customerId,site:resolved}};
 };
 const fromIntent=(intent:Extract<ReturnType<typeof parseAuditIntent>,{kind:'audit'}>):ConversationResult=>{
  const sites=intent.targets?.map(t=>t.site)||[intent.site||customers.find(c=>c.id===intent.customerId)!.domain];
  if(!sites.every(validTarget))return askForUrl();
  return {...intent,action:'audit',text:intent.targets?.length?assistantResponse('R045'):assistantResponse('R044',sites[0]),memory:{...next,topic:'audit-scope',topicFamily:'audit',targetId:intent.customerId,site:sites[0]}};
 };
 const yes=/^(?:yes|yep|yeah|sure|ok|okay|absolutely|go ahead|do it|sounds good|that sounds good|let's do it)(?:\s*,?\s*please)?$/;
 const repair=():ConversationResult=>{const result=reply(assistantResponse((memory.misses||0)>0?'R048':'R047'),memory.pendingAudit?'offer':undefined);result.memory.misses=(memory.misses||0)+1;result.memory.unmatched=[...(memory.unmatched||[]),{utterance:raw,site:memory.site||target.domain,precedingResponse:memory.lastResponseId}].slice(-20);return result};
 const no=/^(?:no|nope|not now|no thanks|no thank you|maybe later|never mind|nevermind)$/;
 if(/^(?:(?:never ?mind)[,\s]+)?(?:please\s+)?(?:stop|cancel)(?:\s+running)?(?:\s+(?:it|that|the|this|current|my))?(?:\s+(?:seo\s+)?(?:audits?|tasks?|checks?|scans?))?(?:\s+please)?$/.test(clean)){const result:ConversationResult=running.length?{action:'stop',text:assistantResponse('R001'),memory:{...next,questionPurpose:purpose||memory.questionPurpose,auditDiscussion:memory.auditDiscussion,topic:memory.topic,recentTopics:memory.recentTopics,topicFamily:memory.topicFamily,targetId:memory.targetId,site:memory.site}}:reply(assistantResponse('R002', customer.domain));delete result.memory.auditDiscussion;return result;}
 if(/\b(?:do not|don't|dont|never)\b.*\b(?:audit|scan|start|run)\b/.test(clean)){const result=reply(assistantResponse('R003'));delete result.memory.auditDiscussion;return result;}
 if(no.test(clean)||isAuditDecline(request)){const result=reply(assistantResponse('R004'));delete result.memory.auditDiscussion;return result;}
 if(/\b(?:not what (?:i|we) (?:meant|asked|was asking|were asking)|you misunderstood|you got (?:it|that) wrong)\b/.test(clean)){const result=reply(promptCards.find(card=>card.id==='repair')!.response);delete result.memory.auditDiscussion;return result;}
 if(/\b(?:real or simulated|results real|simulated|invent findings|make up.*findings|real findings|live audit)\b/.test(clean))return reply(reportMessage('integrity'));
 const reportIntent=reportRequest(request);
 if(reportIntent){
  const referencedSite=/\b(?:for|on)\s+(?:that|this|it|the current|the selected)\b/.test(clean)?memory.site:undefined;
  const requestedSite=domains[0]||(named.length?target.domain:referencedSite||'');
  const site=requestedSite||target.domain;
  const reportRun=selectReportRun(runs,requestedSite,target.id);
  if(reportIntent==='guidance'){
   const message=(reportRun?.status==='complete'||reportRun?.status==='partial')?reportMessage('ready',{site:reportRun.site}):reportMessage('guidance');
   const result=reply(message);result.memory.topic='report-sharing';result.memory.topicFamily='audit';result.memory.site=reportRun?.site||site;result.memory.targetId=reportRun?.customerId||target.id;return result;
  }
  if(!reportRun)return reply(reportMessage('missing',{site}));
  if(reportRun.status==='failed')return reply(reportRun.error||'That audit could not finish. We can try it again.');
  if(reportRun.status!=='complete'&&reportRun.status!=='partial')return reply(reportMessage(reportRun.status==='running'?'running':'stopped',{site:reportRun.site}));
  if(reportIntent==='summary')return reply(reportRun.summary||reportMessage('summary',{site:reportRun.site}));
  const result=reply(reportMessage(reportIntent,{site:reportRun.site}));
  return {action:'report',operation:reportIntent,runId:reportRun.id,text:reportMessage(reportIntent,{site:reportRun.site}),memory:result.memory};
 }
 if(/\b(?:how.*audit.*going|what (?:step|stage) (?:are we|is it)|audit.*almost done)\b/.test(clean)){
  const latest=running.at(-1)||current.at(-1);
  if(latest?.status==='running')return reply(reportMessage('progress',{site:latest.site,step:activeStage(latest)+1,total:AUDIT_STAGES.length,stage:AUDIT_STAGES[activeStage(latest)]}));
  return reply(latest?assistantResponse(latest.status==='complete'?'R018':'R019',latest.site):assistantResponse('R020',customer.domain));
 }
 const unsupportedTool=unsupportedAuditType(request,customers);
 if(unsupportedTool&&!known){const result=reply(assistantResponse('R053',unsupportedTool));delete result.memory.auditDiscussion;delete result.memory.topic;delete result.memory.recentTopics;delete result.memory.topicFamily;delete result.memory.targetId;delete result.memory.site;return result;}
 if(hasAuditExecutionIntent(request)&&hasUnresolvedWebsiteTarget(request)&&!domains.length&&!named.length){
  const result=reply(auditDiscussionMessage('differentTarget'));
  result.memory.topic='audit-scope';result.memory.topicFamily='audit';
  result.memory.site=undefined;result.memory.targetId=undefined;
  delete result.memory.pendingAudit;delete result.memory.pending;
  result.memory.auditDiscussion={needsTarget:true,actionRequested:true};return result;
 }
 if(hasAuditExecutionIntent(request)&&!domains.length&&!named.length&&/\b(?:for|on|of)\s+(?:(?:my|our|the)\s+)?(?:clients?(?:'s)?|prospects?(?:'s)?|their|them)\b/.test(clean)){
  const result=reply(auditDiscussionMessage('target'));result.memory.topic='audit-scope';result.memory.topicFamily='audit';result.memory.site=undefined;result.memory.auditDiscussion={needsTarget:true,actionRequested:true};return result;
 }
 if(memory.auditDiscussion&&!['reset-help','repair'].includes(known?.id||'')){
  const explicitTarget=domains[0]||(named.length===1?named[0].domain:undefined);
  const selectedTarget=/^(?:use|the) (?:the )?(?:current|selected) (?:site|customer|website)$/.test(clean);
  const suppliedTarget=!!explicitTarget&&!isInformationalRequest(request)&&!hasAuditExecutionIntent(request);
  const requestedAction=hasAuditExecutionIntent(request);
  if((suppliedTarget||selectedTarget)&&memory.auditDiscussion.actionRequested)return audit(named[0]?.id||selectedId,selectedTarget?customer.domain:explicitTarget);
  if(suppliedTarget){
   const result=reply(auditDiscussionMessage('site',explicitTarget));result.memory.site=explicitTarget;result.memory.targetId=named[0]?.id||selectedId;result.memory.auditDiscussion={needsTarget:false,actionRequested:false};return result;
  }
  if(requestedAction&&!explicitTarget){
   if(memory.auditDiscussion.needsTarget){const result=reply(auditDiscussionMessage('target'));result.memory.auditDiscussion={needsTarget:true,actionRequested:true};return result;}
   return audit(memory.targetId||selectedId,memory.site);
  }
  if(/^(?:(?:an? )?explanation(?: please)?|explain(?: it| the process| the audit)?(?: please)?|(?:i want to )?learn more|understand the process)$/.test(clean)||(memory.auditDiscussion.awaitingExplanation&&yes.test(clean))){
   const result=reply(promptCards.find(card=>card.id==='audit-scope')!.response);result.memory.topic='audit-scope';result.memory.topicFamily='audit';result.memory.auditDiscussion={...memory.auditDiscussion,awaitingExplanation:false};return result;
  }
  if(yes.test(clean)){const result=reply(auditDiscussionMessage(memory.auditDiscussion.actionRequested?'target':'choose'));if(!memory.auditDiscussion.actionRequested)result.memory.auditDiscussion={...memory.auditDiscussion,awaitingExplanation:true};return result;}
 }
 if(/^(?:run|do|conduct|perform) (?:it|that|the audit) again$/.test(clean)&&!memory.site&&current.length)return audit(current.at(-1)!.customerId,current.at(-1)!.site);
 if(yes.test(clean))return memory.pending==='offer'?(memory.pendingAudit?fromIntent(memory.pendingAudit):audit(memory.targetId||selectedId,memory.site)):memory.pending==='customer'?reply(assistantResponse('R005', customer.domain),'customer'):reply(assistantResponse('R006'));
 if((stripGreetingPrefix(raw).greeted&&!stripGreetingPrefix(raw).text)||/^(?:(?:hi|hello|hey|hiya|good morning|good afternoon|good evening)(?:\s+(?:there|wsi\+?|agent))?|hi[, ]+how are you)$/.test(clean)||/^(?:hi|hello|hey|hiya)(?:[ ,]+there)?(?:[ ,]+(?:wsi\+?|agent))?[.!?]*$/i.test(raw))return reply([assistantResponse('R035'),assistantResponse('R036'),assistantResponse('R037')][(memory.turn||0)%3]);
 if(/^(?:how are you(?: doing)?(?: today)?|how's it going|how is it going|are you there|are you ready)$/.test(clean)&&!running.length)return reply(assistantResponse('R007'));
 // Social feedback can follow an acknowledgement; it is not a new task.
 const appreciation=clean.replace(/^(?:thanks(?: a lot)?|thank you(?: very much)?)[,.!\s]+(?=(?:you|that|this|it|i|we)\b)/,'').replace(/[.!]+$/,'').trim();
 const compliment=/^(?:(?:you (?:were|are|have been)|you've been|that (?:was|is)|this (?:was|is|has been)|it (?:was|is)) (?:so |very |really |extremely |incredibly )?(?:helpful|useful|great|awesome|amazing|a (?:great|big|huge) help)|(?:thanks|thank you) for (?:all your help|your help|your support|the help|helping(?: me| us)?)|(?:i|we) (?:really |truly )?appreciate (?:it|that|you|your help|your support|the help)|(?:you helped (?:me|us)(?: a lot)?|(?:that|this|it) helped(?: a lot)?|that answers my question|much appreciated|great job|well done))(?:[,!. ]+(?:thanks|thank you))?$/;
 if(compliment.test(appreciation))return reply(assistantResponse('R052'));
 if(/^(?:thanks(?: a lot)?|thank you(?: very much)?|great(?:,? thanks)?|perfect(?:,? thanks)?|awesome|cool|sounds good thanks)$/.test(clean))return reply([assistantResponse('R038'),assistantResponse('R039')][(memory.turn||0)%2]);
 if(/^(?:(?:i'?m|i am) (?:good|fine|well|okay|ok)|doing (?:good|well)|good thanks|fine thanks)(?:[, ]+(?:thanks|thank you|and you))?$/.test(clean))return reply(assistantResponse('R008'));
 // Uncertainty is a valid conversational state, not an unrecognised task.
 // Withhold task consent until the participant expresses a concrete intention.
 const uncertainty=clean.replace(/^(?:honestly|actually|well)[,\s]+/,'').replace(/\s+/g,' ');
 if(/^(?:(?:(?:i'm|i am|we're|we are)\s+)?(?:not (?:really |quite )?sure|undecided)(?: yet| right now)?|(?:i|we) (?:don't|do not) know(?: yet| right now| what (?:to do|to work on|i want|we want))?|(?:i'm|i am|we're|we are) (?:still )?(?:just )?(?:browsing|exploring|looking around)|(?:just )?(?:browsing|exploring|looking around))$/.test(uncertainty))return reply(assistantResponse('R043'));
 if(/\b(?:who are you|what are you|your name|what is this)\b/.test(clean))return reply(assistantResponse('R009'));
 if(correction&&(named.length===1||domains.length===1)){
  const corrected=named[0]||customer;const site=domains[0]||corrected.domain;
  const result=reply(assistantResponse('R055',site));result.memory.site=site;result.memory.targetId=corrected.id;return result;
 }
 if(framed&&known){
  const result=reply(known.response,memory.pendingAudit?'offer':undefined);
  result.memory.topic=known.id;result.memory.topicFamily='audit';result.memory.questionPurpose=purpose;
  const namedSite=request.match(/\b(?:for|on|of)\s+(?!(?:a|an|the|me|us|beginners?|now|later|first|small|our|my)\b)(.+?)[?!.]*$/i)?.[1]?.trim();
  result.memory.site=domains[0]||(named.length?target.domain:namedSite||memory.site);result.memory.targetId=target.id;
  result.memory.lastResponseId=`P${String(promptCards.indexOf(known)+1).padStart(3,'0')}-reply`;
  return result;
 }
 const followup=followupIntent(request);
 if(followup){
  if(followup==='compare'){
   const topics=[...new Set(memory.recentTopics||[])].slice(-2).map(id=>promptCards.find(card=>card.id===id)).filter(Boolean);
   if(topics.length===2)return reply(assistantResponse('R056',...topics.map(card=>card!.response.split(/(?<=[.!?])\s/)[0])));
   return reply(assistantResponse('R054'));
  }
  const topic=promptCards.find(item=>item.id===memory.topic);
  if(topic){
   if(topic.followupAction==='audit'&&followup==='more')return audit(target.id,memory.site||target.domain);
   const related=topic.followups?.[followup];
   const answerTopic=promptCards.find(item=>item.id===related)||topic;
   const answer=related?answerTopic.response:topic.followup||topic.response;
   const result=reply(answer,memory.pending==='offer'?'offer':undefined);
   result.memory.topic=answerTopic.id;result.memory.topicFamily=answerTopic.contextFamily;result.memory.targetId=memory.targetId;result.memory.site=memory.site;
   result.memory.lastResponseId=`P${String(promptCards.indexOf(answerTopic)+1).padStart(3,'0')}-${related?'reply':'followup'}`;
   return result;
  }
  if(followup!=='help')return reply(assistantResponse('R054'));
 }
 if(/^(?:what (?:else )?can you do(?: besides .+)?|what do you do|how can you help(?: me| us)?|what can i (?:do|try)|what are your (?:tools|capabilities)|help me get started)(?: here| today)?$/.test(clean)||clean==='help'){const result=reply(assistantResponse('R010'));result.memory.topic='capabilities';delete result.memory.topicFamily;return result;}
 // Recognise a general offer to collaborate even with a conversational lead-in.
 // Keep specific task requests flowing to the audit/goal handlers below.
 const helpLead=clean.replace(/^(?:(?:i(?:'m| am)\s+)?(?:good|great|fine|well|okay|ok|alright|all right|thanks|thank you)[,.!?;:—–\s]+)+/,'').replace(/^and\s+/,'');
 const helpRequest=helpLead.replace(/\s+/g,' ').replace(/\s+please$/,'');
 const generalHelp=/^(?:(?:can|could|may|might) (?:i|we) (?:please )?(?:get|have|ask for|use) (?:(?:some|a little|a bit of|your|some of your) )?(?:help|assistance|support|a hand)(?: (?:with something|with a question|with a task|with a project|here|today|from you))?|(?:would|do) you mind helping (?:me|us)(?: (?:out|with something))?|are you able to help(?: (?:me|us))?(?: with something)?|(?:can|could|may) i ask you (?:something|a question))$/;
 if(generalHelp.test(helpRequest))return reply(assistantResponse('R011'));
 if(/^(?:(?:please\s+)?(?:can|could|would|will)\s+you\s+(?:please\s+)?help(?:\s+(?:me|us))?(?:\s+(?:out|with\s+(?:something|something here|a thing|something please)))?(?:\s+please)?|(?:i|we)\s+(?:could use|need|would like|want)\s+(?:some\s+|a little\s+|your\s+)?help(?:\s+with\s+something)?|help me|i'm just (?:looking|testing)(?: around| this out)?)$/.test(helpLead))return reply(assistantResponse('R012'));
 if(/^(?:again|repeat that|say that again)$/.test(normalisePrompt(request))){
  const topic=promptCards.find(item=>item.id===memory.topic);
  if(topic?.followupAction==='audit'&&!memory.lastResponseId)return audit(target.id,memory.site||target.domain);
  if(topic){const result=reply(topic.response,memory.pending==='offer'?'offer':undefined);result.memory.topic=topic.id;result.memory.targetId=memory.targetId;result.memory.site=memory.site;return result}
  if(!current.length)return reply(assistantResponse('R013'));
  return audit(current.at(-1)!.customerId,current.at(-1)!.site);
 }
 if(memory.pending==='goal'&&/^(?:seo|search visibility|search|organic traffic|website traffic)$/.test(clean))return audit(target.id,memory.site||target.domain);
 if(/^(?:i'm|i am|we're|we are)?\s*(?:not sure|unsure|uncertain)\b/.test(clean)&&auditTopicEvidence(request).score>=3){const result=reply(promptCards.find(card=>card.id==='audit-scope')!.response);result.memory.topic='audit-scope';result.memory.topicFamily='audit';result.memory.site=domains[0]||memory.site;return result;}
 // An execution request can be deferred by a request for an explanation first.
 // Retain the actual audit target separately from the explanation topic.
 const wantsAudit=/\b(?:perform|conduct|run|start|do|like|want|need)\b.*\b(?:seo\s+)?audit\b/.test(clean)||/^(?:please\s+)?(?:seo\s+)?audit\b/.test(clean);
 const explainFirst=/\b(?:but|before|first)\b/.test(clean)&&/\b(?:know|understand|explain|involve|involved|include|includes|check|checks|work|works|take|takes|scope)\b/.test(clean);
 if(wantsAudit&&explainFirst){
  const task=request.split(/\b(?:but|before)\b/i)[0].replace(/[,;]+\s*$/,'');
  const intent=parseAuditIntent(task,selectedId,customers);
  if(intent.kind==='audit'){
   const result=reply(assistantResponse(/\b(?:how long|how much time|duration)\b/.test(clean)?'R015':'R016'),'offer');
   result.memory.pendingAudit=intent;result.memory.topic='audit-scope';result.memory.topicFamily='audit';
   result.memory.targetId=intent.customerId;
   result.memory.site=intent.site||customers.find(c=>c.id===intent.customerId)?.domain;
   return result;
  }
 }
 if(/\b(?:connect|integrat\w*|pull|retrieve|fetch|access|log in|login|sync)\b/.test(clean)&&/\b(?:analytics|ga4|search console|google ads|ads|crm|account|metrics|data)\b/.test(clean))return reply(assistantResponse('R049'));
 if(/\b(?:book.*(?:flight|hotel)|weather|capital of|write.*(?:python|javascript|code)|recipe|tell.*joke)\b/.test(clean))return reply(assistantResponse('R050'));

 const entityOnly=(domains.length>0||named.length>0)&&(/^(?:what about|how about|let'?s (?:look at|focus on)|(?:look at|focus on))\b/.test(clean)||/^(?:https?:\/\/)?[a-z0-9.-]+(?::\d+)?(?:[/?#][^\s]*)?[?!.,]*$/i.test(request)||named.some(c=>[c.name,...(c.aliases||[])].some(name=>name?.toLowerCase()===clean)));
 if(entityOnly){const site=domains[0]||named[0].domain;const result=reply(assistantResponse('R046',site),'offer');result.memory.site=site;result.memory.targetId=target.id;result.memory.pendingAudit={kind:'audit',customerId:target.id,site};return result;}
 if(known){const topicText=known.response.replaceAll('{{1}}',domains[0]||target.domain);const partialTopic=known.category==='seo'&&!isInformationalRequest(request)&&!/^(?:what|why|how|when|where|which|is|are|does|should|explain|tell me)\b/.test(clean)&&!topicText.includes('?');const result=reply(topicText+(partialTopic?' '+assistantResponse('R051',domains[0]||memory.site||target.domain):''),memory.pending==='offer'&&!['repair','reset-help'].includes(known.id)?'offer':undefined);result.memory.recentTopics=known.id==='reset-help'?[]:[...(memory.recentTopics||[]).filter(id=>id!==known.id),known.id].slice(-4);result.memory.topic=known.id==='reset-help'?undefined:known.id;result.memory.topicFamily=known.contextFamily;result.memory.lastResponseId=`P${String(promptCards.indexOf(known)+1).padStart(3,'0')}-reply`;result.memory.targetId=target.id;const namedSite=known.contextFamily==='audit'?request.match(/\b(?:for|on|of)\s+(?!(?:a|an|the|me|us|beginners?|now|later|first|small|our|my)\b)(.+?)[?!.]*$/i)?.[1]?.trim():undefined;result.memory.site=domains[0]||(namedSite&&!named.length?namedSite:named.length?target.domain:memory.site||target.domain);if(known.id==='reset-help'||known.id==='repair'||known.category==='marketing')delete result.memory.auditDiscussion;return result}
 const evidence=auditTopicEvidence(request);
 if(evidence.score>=3&&(evidence.direct||evidence.narrative)&&!hasAuditExecutionIntent(request)){
  const message=evidence.narrative?(evidence.direct?'narrative':evidence.preCall?'prep':'diagnostic'):'topic';
  const result=reply(auditDiscussionMessage(message));result.memory.topic='audit-scope';result.memory.topicFamily='audit';result.memory.site=domains[0]||(named.length===1?named[0].domain:memory.site);
  if(evidence.narrative){const site=domains[0]||(named.length===1?named[0].domain:undefined);result.memory.site=site;result.memory.targetId=named[0]?.id||selectedId;result.memory.auditDiscussion={needsTarget:!site,actionRequested:false,awaitingExplanation:evidence.direct};}
  return result;
 }
 if(isInformationalRequest(request)&&/\b(?:explain|describe|seo|audit)\b/.test(clean))return repair();
 // Explicit tasks outrank incidental scope words such as “what’s broken”.
 if(!/^(?:how|what|why|when|where|which|is|are|does|should)\b/.test(clean)&&(/\baudit\b/.test(clean)||/\b(?:check|review)\b.*\bseo\b|\bseo\b.*\bcheck\b/.test(clean))){
  const task=request.replace(/\s+and\s+(?:show|tell|let)\b[\s\S]*$/i,'').replace(/\b(?:quick|homepage)\b/gi,'');
  const intent=parseAuditIntent(task,selectedId,customers);if(intent.kind==='audit')return fromIntent(intent);
 }
 if(/^(?:tell me more|more details|go on|what next|what should we do next|give me an example|can you explain more|explain that|why|how so)$/.test(normalisePrompt(request))&&memory.topic){
  const topic=promptCards.find(item=>item.id===memory.topic);
  if(topic?.followupAction==='audit')return audit(target.id,domains[0]||memory.site||target.domain);
  if(topic){const result=reply(topic.followup,memory.pending==='offer'?'offer':undefined);result.memory.topic=topic.id;result.memory.targetId=memory.targetId;result.memory.site=memory.site;return result}
 }
 if(/\b(?:what (?:is|does) seo|seo stand for|explain seo)\b/.test(clean)&&!clean.includes('audit'))return reply(assistantResponse('R014'),memory.pending==='offer'?'offer':undefined);
 if(/\b(?:how long|how much time|duration)\b/.test(clean)&&/\b(?:audit|take|this|it)\b/.test(clean))return reply(assistantResponse('R015'),memory.pending==='offer'?'offer':undefined);
 if((/\b(?:what (?:is|does|are)|explain|tell me about|how (?:does|do))\b/.test(clean)&&/\b(?:seo|audit|search engine optimi[sz]ation)\b/.test(clean))||(memory.pending==='offer'&&/what (?:does it check|will it do|does it involve)/.test(clean)))return reply(assistantResponse('R016'),memory.pending==='offer'?'offer':undefined);
 if(/\b(?:progress|status|how(?:'s| is) it going|how far|are you (?:done|finished)|is it (?:done|ready)|what are you (?:doing|working on)|what(?:'s| is) happening)\b/.test(clean)){
  if(running.length){const run=running.at(-1)!;return reply(reportMessage('progress',{site:run.site,step:activeStage(run)+1,total:AUDIT_STAGES.length,stage:AUDIT_STAGES[activeStage(run)]}))}
  const last=current.at(-1);return reply(last?.status==='complete'?assistantResponse('R018', last.site):last?.status==='stopped'?assistantResponse('R019', last.site):assistantResponse('R020', customer.domain));
 }
 if((memory.pending==='customer'||memory.pending==='offer')&&!/^(?:what|why|how|when|where|which|is|are|does|should|can i|could i)\b/.test(clean)){
  if(/^(?:this (?:one|customer|site)|that one|the (?:current|selected) (?:customer|site)|current customer)$/.test(clean))return audit(selectedId);
  const intent=parseAuditIntent((domains.length||named.length)?`audit ${request}`:request,selectedId,customers);
  if(intent.kind==='audit')return fromIntent(intent);
 }
 if(/\b(?:find (?:new )?prospects|outbound|schedule (?:a )?(?:campaign|outbound)|account summary|account context)\b/.test(clean)&&!(/\b(?:seo|audit)\b/.test(clean)))return reply(assistantResponse('R021'));

 if(/\b(?:traffic|visitors?|rankings?|search visibility|organic search)\b/.test(clean)&&/\b(?:down|drop(?:ped|ping)?|fall(?:en|ing)?|declin(?:e|ed|ing)|low|improv(?:e|ing)|help|better|visibility)\b/.test(clean)&&!(/\b(?:audit|scan)\b/.test(clean))){const site=domains[0]||target.domain;const result=reply(assistantResponse('R023',site),'offer');result.memory.site=site;return result;}
 if(/\b(?:help|improv(?:e|ing)|better)\b/.test(clean)&&/\b(?:website|site|marketing|business)\b/.test(clean)&&!(/\b(?:audit|seo|scan)\b/.test(clean)))return reply(assistantResponse('R024'),'goal');
 if(memory.pending==='goal'&&/^(?:seo|search visibility|search|organic traffic|website traffic)$/.test(clean))return audit(target.id,domains[0]||target.domain);
 if(!hasAuditExecutionIntent(request)&&/^(?:what|why|how|when|where|which|is|are|does|should|can i|could i|do i|do we)\b/.test(clean))return repair();
 if(/\bhelp\b/.test(clean)&&/\bseo\b/.test(clean)&&!/\b(?:audit|run|conduct|start|perform)\b/.test(clean))return reply(assistantResponse('R027', target.domain),'offer');
 const intent=parseAuditIntent(request,selectedId,customers);
 if(intent.kind==='audit')return fromIntent(intent);
 if(intent.reason==='declined'||intent.reason==='unsupported')return reply(intent.text);

 if(/^(?:yes|okay|ok|sure)\b/.test(clean))return reply(assistantResponse('R028'));

 if(evidence.score>=3){const result=reply(auditDiscussionMessage(evidence.diagnostic?'diagnostic':'topic'));result.memory.topic='audit-scope';result.memory.topicFamily='audit';result.memory.site=domains[0]||memory.site;return result;}
 return repair();
}
