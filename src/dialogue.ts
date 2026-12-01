/** Dialogue-level operations, independent of particular marketing vocabulary. */
export type FollowupIntent='how'|'why'|'help'|'more'|'steps'|'compare';
export function followupIntent(value:string):FollowupIntent|undefined{
 const text=value.toLowerCase().replace(/[’]/g,"'").replace(/^(?:but|and|so|okay|ok)[,\s]+/,'').replace(/[?!.]+$/,'').trim();
 if(/^(?:how (?:are|do) (?:they|those|these|the two) (?:different|differ|compare)|what(?:'s| is) the difference(?: between them)?)$/.test(text))return 'compare';
 if(/^(?:(?:can|could|would) you (?:please )?show (?:me|us) the steps|where (?:do|can|should) (?:i|we) click(?: to (?:begin|start))?)$/.test(text))return 'steps';
 if(/^(?:show (?:me|us) how|(?:can|could|would) you (?:please )?show (?:me|us) how|what (?:do|should) (?:i|we) do next)$/.test(text))return 'steps';
 // A procedural question is informational; an imperative such as “do it” is not.
 if(/^(?:how (?:do|can|could|would|should) (?:i|we) (?:actually |go about )?(?:do|doing|perform|performing|conduct|conducting|run|running|start|starting|carry out|carrying out|set up|setting up|implement|implementing|achieve|achieving) (?:that|it|this|one|that task|this task)|(?:can|could|would) you (?:please )?show (?:me|us) how to (?:do|perform|conduct|run|start|carry out) (?:that|it|this|one)|what (?:are|would be) the steps(?: for| to)? (?:that|it|this)|how (?:do|can) (?:i|we) get started)(?: (?:exactly|in practice|please|myself|ourselves))?$/.test(text))return 'steps';
 if(/^(?:how|how exactly|exactly how|in what way|how so|how would that work|how does that work|can you explain how|can you be more specific)$/.test(text))return 'how';
 if(/^(?:why|why exactly|why is that|how come)$/.test(text))return 'why';
 if(/^(?:how (?:can|could|would|might) you help(?: me| us)?(?: with (?:it|that|this))?|what can you do to help|can you help (?:me|us) with (?:it|that|this))$/.test(text))return 'help';
 if(/^(?:tell me more|more details|go on|can you explain more|explain that|what do you mean)$/.test(text))return 'more';
}
export function questionParts(value:string):string[]{
 return value.split(/\s*[,;]?\s+(?:and|also)\s+(?=(?:why|how|what|when|where|which|do (?:i|we)|is|are|can i)\b)|[,;]\s*(?=(?:why|how|what|when|where|which|do (?:i|we)|is|are|can i)\b)|[?]\s+(?=(?:why|how|what|when|where|which|do (?:i|we)|is|are|can i)\b)/i).map(part=>part.trim()).filter(Boolean);
}

/** Question purpose is separate from its subject and never grants task permission. */
export type QuestionPurpose='definition'|'scope'|'assistant-workflow'|'user-steps';
export function questionPurpose(value:string):QuestionPurpose|undefined{
 const text=value.toLowerCase().replace(/[’]/g,"'");
 if(/\b(?:(?:how|in what way) (?:can|could|would|do|does|will) (?:you|your (?:tool|system|agent))|how you)\b/.test(text)&&/\b(?:help|assist|support|conduct|perform|run|work)\b/.test(text)||/\bwhat (?:can|could|would|do|will) you (?:do|check)\b/.test(text))return 'assistant-workflow';
 if(/\b(?:what .*?(?:involve|include|cover|check)|what(?:'s| is) involved|scope of)\b/.test(text))return 'scope';
 if(/\bhow (?:do|can|could|should|would) (?:i|we)\b/.test(text)&&/\b(?:start|run|conduct|perform|begin|do|carry out)\b/.test(text)||/\b(?:show (?:me|us) how to|steps to (?:start|run|conduct))\b/.test(text))return 'user-steps';
 if(/\b(?:what (?:is|are)|what does .* mean|definition of|define)\b/.test(text))return 'definition';
}
