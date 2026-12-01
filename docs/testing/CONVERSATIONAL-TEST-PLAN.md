# SEO audit conversational acceptance plan

## Acceptance boundary

This plan tests a browser-only, rules-based assistant for a self-guided SEO audit task. It covers English requests, common North American and European greeting prefixes, six configured customers, arbitrary explicit websites or brand labels, and the supplied SEO question catalog. Greeting recognition does not imply translated conversations.

“100% pass” means every case in the versioned, finite corpus passes its stated contract. It cannot establish correctness for every possible sentence, typo, language, or unbounded conversation. A passing run must report actual case and trace counts, corpus identity, failures, skipped cases and browser evidence; passing test-group counts alone are insufficient. Generated counts are input/state/trace combinations, not a claim of that many unique natural-language phrasings.

## Observable contracts

| ID | Requirement | Failure severity |
|---|---|---|
| C01 | Information, learning, definitions, why/how questions and procedural questions answer without starting a task. | P0 unintended action; P1 irrelevant/fallback answer |
| C02 | Explicit audit execution starts exactly the requested SEO task for the correct immutable site(s), without an unnecessary confirmation. | P0 wrong tool/site or extra task |
| C03 | Greeting, punctuation, case, and politeness variations preserve the underlying intent and target. | P0/P1 |
| C04 | Acknowledgements, general help and short follow-ups preserve the active topic and site independently of task consent. | P1 |
| C05 | References such as one/it/that resolve from a supported prior topic; fresh or unrelated context must not invent an audit. | P0/P1 |
| C06 | Compound informational questions answer each requested part and remain informational. | P0/P1 |
| C07 | Agentic Commerce and other unavailable audit tools never silently become SEO audits or website names. | P0 |
| C08 | Declines/cancellation stop or withhold work. Informational clarification never grants execution consent. | P0 |
| C09 | Pending explicit audit + explanation retains task/site until an affirmative or cancellation. Stopping does not fabricate completion. | P0/P1 |
| C10 | Consecutive unrecognised inputs use progressive repair; recognised input resets the miss count. Logs remain bounded and in memory only. | P1 |
| C11 | Refresh/reset/new session clears topic, targets, pending consent, counters and task history. | P0 |
| C12 | Report opens/shares/downloads the bundled PDF; downloaded bytes match the supplied file. | P0 |
| C13 | Replies are relevant, warm and non-imperative; no em dashes, participant-facing “prototype”, invented findings, or unsolicited warm-up audit steering. | P1/P2 |

### Explicit inherited exception

The earlier approved P012 audit-value continuation is configured to start an audit on “tell me more” or “what next”. It is tested separately as an inherited workflow action, not counted as an informational safety example. This exception remains visible because it conflicts with a stricter universal rule that all explanatory follow-ups must be non-executing. It must not silently spread to other topics. No claim of universal no-action-on-follow-up behaviour may omit it.

## Regression ledger

Permanent examples include: general requests for help; uncertainty after a greeting; appreciation after thanks; greeting-prefixed scope questions; learning about conducting audits; walk-through requests; identifying whether an audit is needed; scope→why-one; scope→procedural-that; scope+why compound→help→but-how; Agentic Commerce versus SEO; website retention across several educational turns; compound cancellation; technical filenames mistaken for sites; malformed URL ports/query strings; and actual report download failure.

Each reported failure must remain in an executable test. New failures are added before fixes. Expected results describe intent, relevant meaning, state and target, rather than merely accepting any reply or reproducing implementation text.

## Coverage layers

1. **Frozen reported regressions:** all known transcripts, including whole multi-turn sequences.
2. **Catalog coverage:** every supplied and implemented Q&A example, with greeting/case/punctuation variations and each relevant task state.
3. **Generated intent matrix:** independent information, execution, refusal, unsupported-tool and social-feedback phrases crossed with prefixes, targets and state.
4. **State-transition traces:** short follow-ups, acknowledgements, task deferral, consent, cancellation, topic changes and fresh memory. Verify intermediate state and action, not only the final answer.
5. **Metamorphic checks:** adding a greeting or changing punctuation/case must not change action or site; swapping the site changes only the site; unrelated topic changes must prevent stale audit-reference inference.
6. **Independent held-out corpus:** separately authored paraphrases with expected meaning fixed before production changes. Record original failures as well as final results. Expand corpus without deleting failing examples.
7. **Browser integration:** Chromium, Firefox and WebKit at desktop 1920×1080 and mobile 390×844. Cover all three entry points, genuine follow-ups during work, stop/retry, independent attempts, completion, exact PDF download, and refresh. Do not mock the PDF response for the successful-download test.
8. **Adversarial boundaries:** negation, other audit types, mixed questions/actions, ambiguous references, multiple sites, URLs with paths/ports/query strings, copied punctuation, casing and common omitted-word errors.

## Execution and evidence

- Run the full existing unit suite plus generated contracts and held-out cases.
- Generated results must contain exact inputs/trace, starting state, expected contract, observed action/text/site, and a stable corpus hash. Preserve first-run failure evidence separately from final evidence.
- Classify failures by root cause. Fix the shared classifier/context/answer-selection layer where possible, not only the failing sentence. Retest frozen failures and the entire regression suite after each change.
- Run browser integration on the final build. Record engine, viewport, scenarios and actual PDF hash. Record any unavailable environment as blocked, never passed.
- Rebuild and verify the hosting ZIP and manifest only after the final source passes.

## Definition of done

Every case in the declared corpus passes, all required browser scenarios pass in all six engine/viewport combinations, zero cases are silently skipped, no P0/P1 findings remain, the production build and typecheck pass, and the delivered build matches tested code. Report the exact scope and any deliberate behavioural exceptions. A finite all-green result is evidence within this boundary, not a guarantee of unrestricted natural-language understanding.


## Narrative/client-context extension

Reported requests, tentative discussion and high-signal audit terms must get topical assistance rather than generic repair, without being converted into execution. Test target knowledge and action permission as separate dimensions. Include unknown client versus selected customer, site-only replies before/after explicit execution choice, references, negation, cancel/reset, unsupported actions and unrelated topic switches. Preserve zero extra confirmation on ordinary explicit selected-customer commands. A scored topic candidate is not a scored permission to act.


Question-purpose regressions: tests/question-purpose.test.mjs verifies definition → assistant workflow, scope versus user procedure, indirect workflow paraphrases, specific FAQ precedence, pending/running informational safety, explicit execution and repeat/status site fidelity. Check action, answer meaning, site and permission independently. Repeated truthful answers are permitted; a changed question purpose must reach its corresponding answer rather than trigger execution.


## Single focused prompt per turn

Conversational prompts must ask for at most one decision or piece of information. Do not present an either/or menu or combine questions with “and”. Factual explanations may describe multiple audit checks or existing controls without asking the participant to choose. Examples give one starting prompt; audit-start guidance gives one chat path. Compound participant questions may receive multiple factual answers, with only the final answer retaining a follow-up ask.

Regression coverage must include the exact client narrative → yes → explanation exchange, explanation synonyms, refusal, explicit execution overriding an explanation offer, unresolved client target collection, and reset/topic changes. The explanation offer tracks awaitingExplanation independently of task permission. A yes to that offer must explain, never run.

The generated C06 start-guide assertion now accepts “chat” as a procedural answer because the new single-path guidance intentionally replaces the former three-path menu. Its answer-meaning and no-action checks remain. The frozen holdout corpus is unchanged.


## Relative website targets

“Different”, “another” and “new” describe a target change, not a resolved website identity. An execution request with that unresolved target asks one website question, clears the previous target and stores the pending execution request. The next supplied domain fulfils that request. Explicit domains/customer names in the original request take precedence; informative, declined and unsupported requests cannot execute. Regression trace includes completed Pela audit → different website → boardom.ca, with no new card before target resolution and exactly one correctly targeted card afterward.


## Request modifier invariance

Compare base requests against now/please/kindly/just in the grammatical request prefix. Classification, resolved targets and pending-target state must remain equivalent. Information-seeking and learning requests remain informational, negation and deferral retain their meaning, and no global word deletion may alter a website/customer name. Shared normalization feeds all classification paths.
