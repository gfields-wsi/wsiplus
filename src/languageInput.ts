/** Shared input preparation. European greetings can prefix an English request;
 * this does not imply support for a conversation in every listed language. */
const separators = /^[\s,.!?;:…/|•·\-–—]+/u;
const greeting = /^(?:good\s+(?:morning|afternoon|evening|day)|g['’]day|hello|hiya|howdy|greetings|morning|afternoon|evening|hey|hi|yo|bonjour|bonsoir|salut|hola|buenos\s+d[ií]as|buenas\s+(?:tardes|noches)|buenas|hallo|guten\s+(?:morgen|tag|abend)|servus|moin|gr[üu][ßs]s?\s+gott|gr[üu]ezi|ciao|buongiorno|buonasera|salve|ol[áa]|oi|bom\s+dia|boa\s+(?:tarde|noite)|hej|hejsan|hei|god\s+(?:morgen|dag|aften)|goedemorgen|goedemiddag|goedenavond|ahoj|dobr[ýy]\s+den|cze[śs][ćc]|dzie[ńn]\s+dobry)(?=$|[\s,.!?;:…/|•·\-–—])/iu;
const address = /^(?:there|everyone|everybody|all|team|folks|guys|mate|friend|wsi\+?|wsi\s+plus|assistant|agent)(?=$|[\s,.!?;:…/|•·\-–—])/iu;
export function stripGreetingPrefix(value:string):{text:string;greeted:boolean}{
 let text=value.normalize('NFKC').trim(),greeted=false;
 for(let count=0;count<4;count++){
  const match=text.match(greeting);if(!match)break;
  greeted=true;text=text.slice(match[0].length).replace(separators,'');
  for(let i=0;i<2;i++){const name=text.match(address);if(!name)break;text=text.slice(name[0].length).replace(separators,'')}
 }
 // Remove courtesy/immediacy modifiers only in a request's grammatical prefix.
 // Never strip target names, negation, learning clauses or deferred timing.
 text=text.replace(/^please[,\s]+(?=(?:can|could|would|will|may) (?:you|i|we)\b)/i,'');
 text=text.replace(/^(?:(now)[,\s]+)(?=(?:can|could|would|will|may) (?:you|i|we)\b)/i,'');
 text=text.replace(/^((?:can|could|would|will|may)\s+(?:you|i|we))\s+(?:(?:now|please|kindly|just)\s+)+(?=(?:help|run|conduct|perform|start|launch|do|audit|scan|check|review|carry|explain|describe|teach|show|walk|talk|tell)\b)/i,'$1 ');
 text=text.replace(/^(?:please\s+)?(?:(?:now|kindly|just)\s+)+(?=(?:run|conduct|perform|start|launch|do|audit|scan|check|review|explain|describe|show|tell)\b)/i,'');
 return {text:text.trim(),greeted};
}
/** Learning intent is independent of the topic being discussed. */
export function hasLearningIntent(value:string):boolean{
 const text=stripGreetingPrefix(value).text.toLowerCase().replace(/[’]/g,"'").replace(/\b(i|we)'d\b/g,'$1 would').replace(/\bi'm\b/g,'i am').replace(/\bwe're\b/g,'we are');
 if(/^(?:(?:i am|we are) )?(?:not sure|unsure|uncertain) (?:how|what|whether)\b/.test(text))return true;
 if(/^(?:(?:just |really |currently |still )?(?:trying|looking|hoping|wanting) to (?:learn|understand|know|find out)|(?:interested in|curious about)|(?:want|need|hope|wish) to (?:learn|understand|know|find out))\b/.test(text))return true;
 return /^(?:(?:i|we) (?:would (?:like|love)|want|need|hope|wish|(?:was|were) hoping)(?: to)?\s+(?:(?:better|really|just|more fully)\s+)?(?:learn|understand|know|find out)|(?:i am|we are|i was|we were|i would be|we would be) (?:looking to (?:learn|understand)|interested in|curious about|wondering (?:about|how|what)|hoping to (?:learn|understand)|trying to (?:learn|understand))|(?:can|could|would|will) (?:you|we) (?:please )?(?:(?:teach|educate) (?:me|us)|help (?:me|us) (?:to )?(?:understand|learn|find out))|(?:please )?(?:teach|educate) (?:me|us)|(?:please )?(?:learn|learning|understand|understanding) (?:more )?(?:about|how|what))\b/.test(text);
}
/** Distinguish information-seeking questions from execution requests such as
 * “Can you run an audit?”. Shared by the conversation and direct task parser. */
/** First-person modal task requests, distinct from procedural/learning questions. */
export function isModalAuditRequest(value:string):boolean{
 const text=stripGreetingPrefix(value).text.toLowerCase().replace(/[’]/g,"'").trim();
 return (/^(?:can|could|may) (?:i|we) (?:please )?(?:run|conduct|perform|start|launch|do|carry out) (?:an?|the|another) (?:seo |website |site |technical )?audit(?:\s+(?:(?:for|on)\s+[^?!]+|now|please))?[?!.]*$/.test(text)||/^(?:can|could|may) (?:i|we) (?:please )?audit (?:a |an |the )?(?:different|another|other|new) (?:website|site|domain)[?!.]*$/.test(text))&&!hasLearningIntent(text)&&!isAuditDecline(text)&&! /\b(?:before|after|if|whether|without|myself|ourselves|manually|how|when|why|what|would|should|but)\b/.test(text);
}
export function isInformationalRequest(value:string):boolean{
 if(isModalAuditRequest(value))return false;
 if(/^(?:please )?(?:show (?:me|us) what needs fixing|find seo issues|spot quick wins|give (?:me|us) a baseline)\b/i.test(stripGreetingPrefix(value).text))return false;
 if(hasLearningIntent(value))return true;
 const text=stripGreetingPrefix(value).text.toLowerCase().replace(/[’]/g,"'").replace(/\b(i|we)'d\b/g,'$1 would');
 if(/^(?:i|we) (?:would (?:like|love)|want|need) (?:an? |the |some )?(?:(?:plain[ -]english|brief|simple|clear|detailed) )?(?:explanation|overview|breakdown|information|details)\b/.test(text)||/^(?:i|we) (?:would like|want|need) to (?:know|understand|learn)\b/.test(text))return true;
 if(/^(?:can|could|would|will) (?:an?|the|this|our|my) (?:seo )?audits?\b/.test(text)||/^(?:can|could|would) you (?:assess|check|explain|help me decide) (?:whether|if)\b/.test(text))return true;
 const explainVerb='(?:go over|explain|describe|tell (?:me|us)|help (?:me|us) understand|(?:walk|talk) (?:me|us) through|give (?:me|us) (?:an? |the )?(?:overview|explanation|breakdown)|show (?:me|us) (?:what|how))';
 if(new RegExp('^(?:(?:can|could|would|will) (?:you|we) (?:please )?|please )?'+explainVerb+'\\b').test(text))return true;
 return /^(?:how\b|what\b|why\b|when\b|where\b|which\b|is\b|are\b|does\b|should\b|will(?!\s+you\s+(?:please\s+)?(?:run|start|conduct|perform|launch|audit))\b|do\s+(?:i|we|you|small|all)\b|(?:can|could|may)\s+i\b)/.test(text);
}
/** Resolve short references only when the immediately tracked topic is an audit. */
export function resolveAuditReference(value:string, context:{topic?:string;topicFamily?:'audit';site?:string;pendingAudit?:unknown}):string{
 if(!context.pendingAudit&&context.topicFamily!=='audit')return value;
 const clean=value.toLowerCase().replace(/[’]/g,"'").replace(/[?!.]+$/,'').trim();
 if(/^(?:why (?:do|would|should) (?:i|we) (?:need|have|run|do) (?:one|it|that)|do (?:i|we) (?:really )?need (?:one|it|that)|why (?:is|would|could|might) (?:it|that) (?:be )?(?:useful|helpful|important|necessary|worthwhile))$/.test(clean))return 'Why do I need an SEO audit?';
 if(/^(?:what (?:does|would) (?:it|that|one) (?:involve|include|check|cover)|what is involved|what's involved|how does (?:it|that) work)$/.test(clean))return 'What is an SEO audit?';
 if(/^(?:how long (?:does|would|will) (?:it|that|one) take|how much time (?:does|will) (?:it|that) take)$/.test(clean))return 'How long does an SEO audit take?';
 if(/^(?:how often should (?:i|we) (?:run|do) (?:one|it|that)|when should (?:i|we) (?:run|do) (?:one|it|that))$/.test(clean))return 'How often should I run an SEO audit?';
 if(/^(?:is (?:it|that|one) worth it|would (?:it|that|one) help)$/.test(clean))return 'Is an SEO audit worth it?';
 if(/^(?:(?:can|could|would|will) (?:you|we) (?:please )?)?(?:run|start|conduct|perform|do) (?:one|it|that)(?: (?:now|please|for me|for us))?$/.test(clean))return 'Run an SEO audit'+(context.site?' for '+context.site:'');
 return value;
}
/** Deferral is a refusal to execute now, irrespective of an audit keyword. */
export function isAuditDecline(value:string):boolean{
 const text=stripGreetingPrefix(value).text.toLowerCase().replace(/[’]/g,"'");
 return /\b(?:after|once|when|until|before)\s+(?:i|we|you)\s+(?:(?:have|am|are)\s+)?(?:approve|confirm|give (?:permission|approval)|ready)\b/.test(text)||/\b(?:do not|don't|dont|never|no (?:seo )?audits?|skip (?:the |this )?audit|hold off|not yet)\b/.test(text)||/\b(?:leave|save|postpone|defer|wait).*\b(?:audit|it|that).*\b(?:later|another time|for now)\b/.test(text);
}
/** Positive task grammar is required before a target can be interpreted.
 * Mentioning a task, its subject or an execution verb inside a question is insufficient. */
export function hasAuditExecutionIntent(value:string):boolean{
 const text=stripGreetingPrefix(value).text.toLowerCase().replace(/[’]/g,"'").replace(/\b(i|we)'d\b/g,'$1 would').replace(/\b(i|we)'ll\b/g,'$1 will').trim();
 if(isModalAuditRequest(text))return true;
 if(isInformationalRequest(text)||isAuditDecline(text))return false;
 if(/^(?:(?:can|could|would|will) you )?help (?:me|us) with (?:an? |the )?(?:seo |site |website )?audit\b/.test(text)||/^(?:please )?(?:give|provide|generate|create|send) (?:me|us) (?:an? |the )?(?:(?:quick|thorough|full|complete|detailed|technical) )?(?:seo |site |website )?audit\b/.test(text))return true;
 if(/^(?:please )?(?:pull|generate|give (?:me|us)) (?:an? |the |quick )?(?:seo )?(?:audit report|seo report|seo audit)\b/.test(text))return true;
 if(/^seo audits? (?:for|on)\s+\S/.test(text))return true;
 const action='(?:audit|show|give|kick off|find|spot|run(?:ning)?|conduct|perform|start|launch|do|scan|analy[sz]e|assess|evaluate|check|review|carry out|look at|look over)';
 const polite='(?:(?:can|could|would|will) you (?:please )?(?:help (?:me|us) (?:to )?)?|(?:would|do) you mind |please )?';
 if(new RegExp('^'+polite+action+'(?:ing)?\\b').test(text))return true;
 if(/^(?:i|we) (?:would like|want|need|will|am ready|are ready) (?:you to |to )?(?:(?:please |help (?:me|us) (?:to )?)?)(?:run|conduct|perform|start|launch|do|audit|scan|analy[sz]e|assess|evaluate|check|review|carry out|(?:an?|another|the) (?:seo |site |website |technical )?audits?)\b/.test(text))return true;
 return /^(?:again|run it again|try again|do that again|please do that again)\b/.test(text);
}

/** A relative target describes a change, not the identity of a website. */
export function hasUnresolvedWebsiteTarget(value:string):boolean{
 const text=stripGreetingPrefix(value).text.toLowerCase();
 return /\b(?:(?:a|an|the|some)\s+)?(?:different|another|other|new)\s+(?:website|site|domain|customer|account)\b|\b(?:website|site|domain)\s+(?:other than (?:this|that)(?: one)?|somewhere else)\b/.test(text);
}
