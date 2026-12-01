# Conversational audit results

Date: 30 November 2026. Scope: the bounded SEO-audit contract in CONVERSATIONAL-TEST-PLAN.md.

## Result

- Generated input/state/trace combinations: 23,459/23,459 passed; zero failed or skipped.
- Independently authored, frozen scenarios: 49/49 passed.
- Complete Node regression suite: 329/329 test groups passed; zero failures, skips or cancellations.
- TypeScript check and production build passed.
- Final browser integration: 6/6 engine/viewport flows passed.

Generated counts are combinations, not unique sentences. These results do not establish unrestricted natural-language correctness.

## Coverage

| Generated contract group | Passed / executed |
|---|---:|
| catalog-information | 14,840 / 14,840 |
| information-meaning | 2,520 / 2,520 |
| execution-sites | 3,360 / 3,360 |
| refusal-and-type | 630 / 630 |
| context-traces | 576 / 576 |
| reference-boundaries | 160 / 160 |
| compound-questions | 1,373 / 1,373 |

Catalog coverage includes all 83 current topics and 212 authored example utterances. The matrix crosses ten greeting/address forms with seven starting conversation/task states. Additional independent meaning cases vary case/punctuation, commands vary task verbs and exact target sites, and multi-turn traces exercise acknowledgements and references. Compound coverage includes three-clause permutations plus a longer multi-part request.

## What the first run found

The first generated corpus (v1) passed 21,614/22,086, with 472 failing combinations. Its stored baseline preserves full group counts and the first 250 failure records. The later v2 corpus adds compound-question cases without deleting the original groups.
The independent frozen corpus initially passed 27/49, with 22 failed scenarios. All original held-out cases and baseline outcomes were retained unchanged.

Root-cause fixes covered:

- Indirect learning/modality requests classified as actions or given a generic repair.
- Information intent recognised but no subject-based answer selected, including auditing/gerund forms.
- Task grammar and scope descriptions parsed as extra site names.
- Deferral phrases and conversational repairs leaving execution eligible.
- Explicit corrections retaining the rejected site instead of the replacement.
- Comma-separated questions and comparisons losing clauses or recent topics.
- Procedural/help references and unknown brand targets losing context across turns.

## Browser evidence

| Engine | Viewport | Initial audit entry | Result |
|---|---|---|---|
| chromium | 1920 × 1080 | typed | passed |
| chromium | 390 × 844 | typed | passed |
| firefox | 1920 × 1080 | navigation | passed |
| firefox | 390 × 844 | navigation | passed |
| webkit | 1920 × 1080 | suggestion | passed |
| webkit | 390 × 844 | suggestion | passed |

Every flow checked the held-out conversation sequence, an informational question during an active audit without creating another run, stop/frozen progress, retry and completion, actual PDF download and exact bytes, and refresh with empty local/session storage, cookies and Cache Storage. The three audit entry points were exercised across the six flows. Successful PDF responses were not intercepted or replaced.

Downloaded supplied PDF SHA-256: `2a5b7ae63a535c4b29dbc59494ab8ae74887d657cfa445b45aa6da06556e3195`.

## Traceability and limits

Generated corpus v2 identity: `744c6ee7e32e9d63c915c6ca4f8c019eeaa8aa0bf350e0160a1b9121bf4c60fc`.
Frozen independent test file SHA-256: `86ad5d17c00d9283fb3fe98057452c657712d50712d373373909e23ea0059237`.

- Machine evidence: qa/conversation-contract-results.json, qa/conversation-holdout-results.json, qa/conversation-holdout-browser-results.json.
- Baselines: qa/conversation-contract-initial-results.json and qa/conversation-holdout-baseline.json.
- Reproduction: node --test tests/*.test.mjs; run tests/conversation-holdout-browser.mjs against the rebuilt preview with the configured Playwright browsers.
- The deliberately inherited P012 audit-value continuation remains an action on “tell me more” or “what next”, as documented in the plan. It is not represented as a non-executing information case.
- Automated relevance checks require meaningful concepts; they cannot fully judge tone, usefulness or every semantic nuance. The independent corpus is now regression evidence after fixes, rather than a claim of unseen evaluation.
- No required case is blocked or silently excluded. No known P0/P1 failure remains within the declared corpus. Unseen wording and future requirements still require new tests.


## Post-audit correction: omitted-subject learning requests

The participant subsequently found “trying to learn how to run a SEO audit” executing a task. The prior corpus did not cover this omitted-subject form. Its all-green result did not establish universal intent correctness.

The shared learning classifier now covers omitted subjects, while an affirmative task-grammar gate protects the direct parser before entity extraction. The conversation’s keyword-only execution fallback was removed. An unknown input that merely mentions audit vocabulary cannot use that fallback to start a task. Positive imperative, polite and explicitly supported shorthand requests remain covered.

Additional independent tests cover subjectless learning families, narrative/third-party mentions, pending/active states and positive execution controls. The complete suite now passes 329 groups. Independent exact desktop/mobile checks passed without creating an audit or phantom site. All six cross-engine workflow/PDF/reset checks passed again. This new incident and the new tests are retained, rather than being represented as covered by the original baseline.


## Approved intent expansion and report-state actions

The 59 utterances in seo_audit_intent_expansion_mappings.md were incorporated with the approved corrections. Informational and symptom questions do not automatically initiate audits. Explicit diagnostic commands and new-report generation requests retain direct execution. Keywords/entities identify subject/targets rather than authorising a task by themselves. Older contrary automatic-question/traffic expectations were explicitly superseded; the frozen independent 49-case corpus was unchanged.

Report state is checked before Open, Download and Share actions. Generic report requests select the latest completed report even when a newer audit is running; an explicitly named or referenced site limits selection to that site. Missing, running and stopped attempts do not falsely announce report completion. Report progress uses named site/step/total/stage fields, with missing-field validation.

Summarization was deferred by the user. No static findings or canned PDF summary were added. Requests for summaries receive the truthful unavailable boundary, not a fabricated summary or a new audit. The supplied PDF is unchanged.

Final validation: 357/357 automated test groups, TypeScript and production build pass. The generated matrix passes 23,949/23,949 combinations; the frozen independent corpus remains 49/49. The independent agent validated all new utterance groups and found a real browser/context selection failure, which was corrected and regression-tested. The agent then hit a usage limit; the primary agent completed all six final browser flows directly.

Browser evidence: qa/intent-expansion-browser-results.json; reproduction: tests/intent-expansion-browser.mjs. All three engines at desktop/mobile verified informational safety, explicit diagnostic execution, named progress fields, report absence/running/stopped/completed states, actual Open popup, exact-byte Download, Share arguments captured locally, latest-completed selection and reset. A WebKit test-clock setup race was corrected before its two successful flows; it was not an application failure.


## Narrative and buried-topic expansion

The expanded reference was incorporated with adapted permission rules. Canonical audit topics and diagnostic/client context rescue a relevant discussion before generic repair. Topic scoring does not authorise an action, and narrative lead-ins are not stripped into imperative commands.

Client discussions track unresolved target and explicit action choice separately from the selected customer. A website supplied while discussing the goal is acknowledged without starting a task. If the participant explicitly chooses execution for an unknown client site, the assistant asks for that site; the next resolved site fulfils that pending request. Normal explicit audit commands still use the selected customer without extra confirmation.

All six new examples are covered. Independent tests found cancellation/reset retaining the new permission state; both defects were fixed, as was unrelated-topic cancellation of that state. Generic noise still uses progressive repair; unsupported audits never become SEO tasks. No fresh findings or time estimates were added. Summarization remains deferred.

Validation: 374/374 full automated test groups, TypeScript and production build pass. An additional 180-combination narrative grammar matrix passes. The independent agent passed 38 combined narrative/report-state groups and two desktop/mobile browser flows on the final build, covering exact narrative, site-only acknowledgement, action-then-target, cancel/reset, and explicit default commands. The bundled PDF remains unchanged.


## Question purpose and workflow answers

Question purpose now refines broad audit topic matches: definition, scope, assistant workflow, and user instructions. The existing session memory records that purpose alongside topic and site. Questions about how the assistant helps reach the workflow answer before broad scope or general capability rules. Specific SEO FAQs keep precedence. Changed-purpose answer collisions are resolved by selecting the relevant purpose, without advancing a task or forbidding legitimate repeated definitions or status. Explicit repeats of an informational answer do not grant execution permission.

The exact reported two-turn exchange and independent paraphrases pass. Independent testing caught indirect “In what way” phrasing and repeat targeting with missing dialogue memory; both were corrected. Framed questions retain external domains and arbitrary customer labels. No new storage or API was added.

Validation: 382/382 automated groups, including 8 independent question-purpose groups; 23,949 generated cases and the unchanged 49-scenario holdout pass. TypeScript and production build pass. These are bounded tests, not a guarantee for every possible utterance.

Final independent desktop (1920px) and mobile (390px) browser checks pass: distinct workflow answer, no implicit execution, explicit Miik task, active-question safety, and refresh reset. Screenshots: qa/question-purpose-1920.png and qa/question-purpose-390.png.


## First-person modal execution

Corrected the shared overbroad “Can I” information rule. First-person modal task requests (“Can I run an SEO audit for boardom.ca?” and “Could we conduct an SEO audit?”) now express execution intent. Procedural how questions, learning requests, conditional constraints, declines, and unsupported task types remain separate. The shared classification feeds FAQ selection and the direct parser; the final conversation repair guard now respects positive execution intent. No UI or response-copy changes.

Validation: 388/388 automated groups pass, including six independent modal regression groups. TypeScript and production build pass.

Independent Chromium desktop/mobile browser checks pass: how-question creates no task; after refresh the exact first-person boardom.ca request creates one correct-site audit card. Evidence: qa/first-person-audit-1920.png and qa/first-person-audit-390.png.


## Single focused question globally

Reviewed all 238 conversational response entries and replaced actionable choice menus and compound questions with a single focused prompt. This includes client discussions, general goals, uncertainty, recovery, orientation, examples, SEO advice, marketing advice and audit-start guidance. Factual lists describing audit checks and existing PDF controls remain explanatory content, not decisions demanded of the participant.

An audit discussion now explicitly tracks awaitingExplanation. A yes to the explanation offer returns scope information without permission to execute. The literal “explanation” reply also resolves correctly. Explicit execution still takes precedence and target collection remains separate. Compound participant questions receive factual answers with at most one final follow-up ask.

Validation: 394/394 automated groups pass, including six independent single-question regression groups; TypeScript and production build pass. The generated guide test now accepts chat as the single instructional path; frozen holdout expectations are unchanged. Response inventory and deployment archive regenerated.

Final independent desktop/mobile browser flows pass: single explanation question, yes/explanation resolve scope, no implicit task, explicit example.org task creates exactly one card. Evidence: qa/single-question-1920.png and qa/single-question-390.png.


## Different website target resolution

Relative website descriptors no longer become literal site names. After a completed Pela audit, “can you run a SEO audit for a different website?” returns “Certainly. Which website?” with no task, clears the previous target and retains only the unresolved execution request. Providing boardom.ca starts exactly one correctly targeted audit. Explicit domains/names take precedence; direct parser also refuses unresolved relative targets. Cancel/reset, questions and unsupported audits retain execution safeguards.

Independent testing caught first-person “Can we audit a new domain?”; the shared modal request classifier now handles that family too. All400 automated test groups pass, including six independent target-resolution groups. TypeScript and production build pass. Deployment ZIP and response inventory updated.

Final independent desktop/mobile browser2/2 flows pass: original completed report retained, no new card for unresolved target, one correct boardom.ca task after address supplied. Evidence: qa/different-site-1920.png and qa/different-site-390.png.


## Request modifier normalization

Shared preprocessing now removes now/please/kindly/just only in grammatical request prefixes, before topic and intent matching. The exact “can you now run a SEO audit for a different website?” follows the same unresolved-target path as the unmodified request. Information-seeking/learning/negative clauses retain their meaning. Independent tests caught leading courtesy punctuation, approval-qualified deferral, and Now Studio target preservation; these were corrected before release.

All406 automated groups pass, including six independent modifier-invariance groups. TypeScript passes. Coverage is bounded authored phrasing, not a guarantee for unrestricted natural language.

Final independent desktop/mobile browser2/2 flows pass: completed Pela preserved, NOW different-site prompt waits, boardom.ca starts one task, modified informational questions add no task. Evidence: qa/polite-modifiers-1920.png and qa/polite-modifiers-390.png. Production build passes and ZIP regenerated.
