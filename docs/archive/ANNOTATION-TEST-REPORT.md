# Annotation verification — November 27, 2026

**Current PDF status:** The supplied PDF is now bundled with the application. The prior external-publication dependency mentioned in historical entries below is closed; see the final bundled-report verification.

The focused production-browser checks passed **18/18 groups**, with no blocked groups or browser errors: Chromium, Firefox, and WebKit, each at 1792×1105 and 390×844.

Verified the customer dropdown’s six choices, compact Outfit styling, placement, pointer selection, keyboard selection, Escape, and outside dismissal. Verified all eight Refresh/Download/Share controls have native hover titles and descriptive accessible names. Verified right-aligned “You”, a bordered assistant reply, and SEO progress/completion with the customer site retained.

The first pass found a 34px avatar displacement in every engine and viewport. After the application fix, the overlay avatar matches the original image’s coordinates within 1px, dimensions, source, and crop. Opening causes no surrounding layout shift. The overlay stays within the viewport, contains keyboard focus, closes through Escape/outside/avatar, and restores trigger focus. Desktop and mobile screenshots were also inspected directly.

Evidence: [machine-readable results](../../qa/annotation-results.json), [desktop overlay](../../qa/annotation-chromium-1792-profile.png), [mobile overlay](../../qa/annotation-chromium-390-profile.png), [desktop messages](../../qa/annotation-chromium-1792-messages.png), [dropdown](../../qa/annotation-chromium-1792-dropdown.png), [focused test](../../tests/annotation-checks.mjs).

The existing functional runner’s customer-selection helpers were migrated to the new accessible combobox. The full 66-group suite was deliberately **not rerun** for this focused annotation revision; its previous results apply to the preceding build. These checks do not verify actual published PDF contents; report publication remains the previously accepted external dependency.

## Completion transition follow-up

A targeted Chromium clock check passed with normal and reduced motion: all seven completed stages remain visible for 650ms, the exit phase then runs for 260ms, and the report retains its site and both actions. A repeated audit also completes while retaining the earlier report. Computed report-entry animation is 220ms normally and zero with reduced motion. This follow-up was not a full-suite or cross-browser rerun. Reproducible focused check: `tests/completion-transition-check.mjs` (production preview at port 4173).

## Approved compact-card follow-up

Targeted Chromium checks passed at 1792×1105 and 390×844: a single monotonic overall progress bar, all seven labels, correct step and row states, and no page horizontal overflow. Card heights were 410.19px desktop and 399.58px mobile. The 650ms completed hold and 260ms exit, retained report site/actions, and repeated attempts passed. Both screenshots were inspected: [desktop](../../qa/compact-audit-1792.png), [mobile](../../qa/compact-audit-390.png). Evidence: `qa/compact-audit-results.json`; reproducible check: `tests/compact-audit-check.mjs`. This approved layout supersedes the earlier seven-bar presentation. No full-suite or cross-browser rerun was performed for this change.

## Stop control follow-up

Targeted Chromium desktop/mobile checks found draft loss when Stop changed back into a submit button during activation. After preventing the native submit default, pointer and keyboard activation preserve the draft and return textarea focus. Both running attempts for the selected customer freeze beyond 60 seconds, with no spinner or report; the agent returns to ready. Retry, typed stop, isolation of another customer's running audit, and normal completion restoring the submit arrow passed with reduced motion enabled. Reproducible check: `tests/stop-audit-check.mjs`. No full-suite or cross-browser rerun was performed.

## Approved typography follow-up

Bounded Chromium computed-style checks passed at 1920×1080, 1440×900, and 390×844 for the approved navigation, composer, caption, audit, report, performance, menu, dialog, account and retained mascot/selector sizes. Navigation remained Light 300. Independent comparisons of table and visiting-agent names/counts against the original audit found no size changes (42 matching observations at each desktop width; 84 repeated mobile observations). Desktop/mobile screenshots showed no cut-off long card title, navigation label, or flyout identity. The performance pane requires vertical scrolling at narrower sizes; the purchase table retains horizontal scrolling. No page horizontal overflow was found. Evidence: `qa/typography-results.json`, `qa/typography-*-performance.png`, `qa/typography-*-profile.png`; reproducible check: `tests/typography-check.mjs`. No full-suite or cross-browser rerun was performed.

## Approved flat performance follow-up

Eight targeted browser/viewport flows passed: Chromium at 1920, 1440, 1024 and 390px; Firefox and WebKit at 1920 and 390px. Verified 25/50/25 desktop columns, keyboard expansion/collapse from five to ten purchases, collapse on customer change, seven traffic bars, weekly/monthly values and changes, avatar overlay anchoring, independent performance scrolling, and SEO stop/retry/completion. An initial 1440px overflow was corrected in the application; the latest build has exact viewport page width, with intentional internal table scrolling. Desktop/mobile screenshots were inspected. Evidence: `qa/flat-performance-results.json`, `qa/flat-*.png`, `tests/flat-performance-check.mjs`. The approved flat layout supersedes visiting-agent and white analytics cards. No full regression suite was run.

## Rule-based conversation follow-up

Six focused flows passed: Chromium, Firefox and WebKit at 1920 and 390px. Greetings/small talk avoid SEO steering; capability copy discloses simulation; informational SEO questions do not start audits. Vague goal → search visibility → offer → yes starts an audit; traffic concerns only offer; declining clears the offer. Status reflects the actual stage, “stop it” freezes progress, unsupported-customer clarification accepts Miik, and unsupported tools do not redirect to SEO. Switching customer, reload and a fresh browser context discard pending consent; “yes” then starts nothing. Local/session storage, cookies, Cache Storage and service-worker registrations were empty. Typed audits still start. A separate Chromium check verified Reset demo discards pending consent, ambiguous informational questions and unsupported-domain concerns do not start audits, and the navigation audit action still works. Evidence: `qa/conversation-results.json`, `qa/conversation-*.png`, `tests/conversation-check.mjs`. No full regression suite was run; this validates deterministic rules, not an LLM.

## Expanded prompt-library follow-up

Thirty independent direct-router checks passed across natural first-use requests, SEO/technical FAQs, marketing metrics and channels, ranking guarantees, live-data limitations, informational named-site questions, explicit execution, and FAQs during customer clarification. Content inspection found two first-use gaps (“Hello there, WSI+!” and “Not sure where to begin”); both were fixed and passed stricter assertions. Topic follow-ups and preserving a Miik audit offer through a FAQ also passed.

Six built-browser flows then passed: Chromium, Firefox and WebKit at 1920 and 390px. Verified greetings/help avoid steering and participant-facing “prototype” wording; SEO/rankings/ROAS/canonical and named-site questions do not execute; FAQ → “again” does not start an audit; topic details respond; reload/reset discard pending consent; explicit Miik execution and stop work; local/session storage, cookies, Cache Storage and service-worker registrations remain empty. Evidence: `qa/prompt-coverage-results.json`, `qa/prompt-browser-results.json`, `qa/prompt-library-*.png`; reproducible tests: `tests/prompt-coverage-check.mjs`, `tests/prompt-browser-check.mjs`. This is bounded coverage of deterministic responses, not a claim that arbitrary language is supported. No full regression suite was run.

## Centralized response-copy follow-up

Four direct copy/context groups and 30 existing adversarial prompts passed. Review found a stale-target mismatch: a selected-Pela proposal could retain a prior Miik target; this was fixed and the exact sequence retested. Six final built-browser flows passed across Chromium, Firefox and WebKit, desktop/mobile: an uncertain company request proposes the selected site without executing; “yes” accepts that site; “Miik” selects the alternative; unsupported domains never silently fall back. Greeting/FAQ replies contain no old customer-order wording, participant-facing “prototype”, or unresolved placeholders. Evidence: `qa/response-copy-results.json`, `qa/response-copy-browser-results.json`, `qa/response-copy-*.png`; tests: `tests/response-copy-check.mjs`, `tests/response-copy-browser.mjs`. Source review also identified inline status/dialog UI separately from conversational replies for inventory completeness. No full regression suite was run.

## Any-site audit follow-up (supersedes configured-only confirmation rules)

The latest user requirements allow arbitrary domains/brand labels and multiple explicit sites without confirmation. Tests in `demo.test.mjs`, `self-guided-routing.test.mjs` and `conversation.test.mjs` were updated only where their former configured-only/confirmation expectations were superseded; negative and informational safeguards remain. Eleven independent new routing groups pass. Review found and verified fixes for phantom URL port/query targets and an unknown-brand audit-value follow-up incorrectly retaining the selected site. Direct goal selection was also fixed to execute before FAQ matching.

Six final production-browser flows passed: Chromium, Firefox and WebKit at 1920 and 390px. Verified external URL normalization, immediate Acme audit, three-site batch, audit-value follow-up starting Acme, informational questions avoiding automatic tasks, reload discarding topic consent, and goal → SEO starting the selected site. No em dashes/retired customer-order copy appeared; local/session storage, cookies and Cache Storage were empty. Evidence: `qa/any-site-browser-results.json`, `qa/any-site-*.png`; tests: `tests/any-site-routing.test.mjs`, `tests/any-site-browser.mjs`. Earlier configured-only and proposal-confirmation test results above are historical and do not describe the current behavior. No full browser regression suite was run.

## Explicit request with scope-first follow-up

Seven independent deferred-audit unit cases pass. Testing found imperative “Audit Miik/Acme, but explain…” did not retain a deferred task, and a crawling clarification erased an external task; both were fixed and retested. Cancellation and fresh-memory guards remain intact, and a purely educational scope question does not create consent.

Chromium checks passed at 1920 and 390px for the exact reported transcript: “I'd like to perform an SEO Audit, but want to know what's involved first.” explains without running; “sure” starts pelacase.com. Reload then “sure” starts nothing. An external example.org request also retains its site through scope and duration explanations before consent. Tests: `tests/deferred-audit.test.mjs`, `tests/deferred-audit-browser.mjs`; screenshots: `qa/deferred-audit-1920.png`, `qa/deferred-audit-390.png`. No full browser suite or cross-browser rerun was performed.

## First-use uncertainty follow-up

Five independent unit groups pass for “hi” → “I'm not sure yet”, curly/plain uncertainty variants, clearing previous offer/deferred consent, and keeping specific SEO uncertainty distinct. Chromium checks at 1920 and 390px confirm the exact exchange returns R043 without an audit, and subsequent “sure” still starts nothing. Tests: `tests/uncertainty.test.mjs`, `tests/uncertainty-browser.mjs`; screenshots: `qa/uncertainty-1920.png`, `qa/uncertainty-390.png`. No app findings; no full browser suite or cross-browser rerun.

## Supplied new-user guidance follow-up

The uploaded reference was treated as draft guidance, with the user's existing non-steering, non-imperative and transient-memory preferences taking precedence. Seventeen independent unit groups pass across every listed utterance category: explicit/current/brand/problem/homepage/status audit requests; broader marketing; symptoms; orientation/trust; cancellation; entity routing; consecutive repair; context/reset. Findings closed include compound cancellation, repair accidentally consuming an offer, wrong homepage target, missing entity context/integration boundaries, and missing prior response identity for templated replies. Bare URLs now receive an entity offer; only those superseded converse expectations were updated in the earlier any-site tests. Explicit audits remain immediate.

Six final browser flows pass across Chromium, Firefox and WebKit at 1920 and 390px. Verified entity → consent retains acme.ca, problem-focused audit targets example.com, homepage targets pelacase.com, compound cancellation stops, conversational repair cannot authorize an audit, repeated fallback remains distinct without SEO steering, and integration claims remain honest. Reload clears chat/consent; local/session storage, cookies, Cache Storage and service workers remain empty. All observed network requests stayed on the local preview origin. Direct tests verify unmatched records are limited to 20 in-memory entries with site/prior response metadata, reset repair counts after a recognized response, and fresh memory has no log. Evidence: `qa/new-user-guidance-browser-results.json`, `qa/new-user-guidance-*.png`; tests: `tests/new-user-guidance.test.mjs`, `tests/new-user-guidance-browser.mjs`. No full legacy browser regression suite was run.

## Actual bundled report verification

Three real production-browser download checks passed in Chromium, Firefox and WebKit without PDF transport interception or fixtures. `/auditreport.pdf` returned HTTP 200 with `application/pdf`; clicking the completed card's Download button produced the supplied 134,622-byte document in every engine. Downloaded bytes matched `/Users/gregfields/Downloads/auditreport.pdf`, SHA-256 `2a5b7ae63a535c4b29dbc59494ab8ae74887d657cfa445b45aa6da06556e3195`.

The card's Open link uses that same bundled URL with a new-tab target. The Share API received the identical URL, captured locally without sending to any recipient. No `wsiventures.com` request or report-unavailable dialog occurred. Evidence: `qa/bundled-report-results.json`; reproducible test: `tests/bundled-report-check.mjs`. The earlier external PDF publication dependency is closed. This verifies file identity and delivery, not an editorial audit of PDF content.

## Appreciation follow-up

Five independent appreciation groups pass: the exact thanks → “you were very helpful” exchange, usefulness variants, negative-feedback guards, mixed explicit tasks, and clearing prior consent without SEO steering. Initial review found missing natural variants and phantom courtesy targets (“Thank”/“were helpful”) on mixed audit requests; all were fixed and retested. Chromium desktop/mobile checks confirm the exact exchange responds naturally and “Thank you, please audit miik.ca” produces exactly one Miik card. Tests: `tests/appreciation.test.mjs`, `tests/appreciation-browser.mjs`; screenshots: `qa/appreciation-1920.png`, `qa/appreciation-390.png`. No full browser suite or cross-browser rerun was performed.

## Unsupported audit-type follow-up

Seven independent parser/conversation groups pass for agentic-commerce, security, accessibility, social-media and email-marketing audits. Review found four qualifier/reversed-word-order requests still became SEO targets; these were fixed and retested. Unsupported requests neither run SEO nor create an offer that “sure” can accept, including with stale or deferred consent. Informational/negative requests remain non-executing, while generic audits and explicit SEO audits for a brand named Agentic Commerce remain available.

Chromium desktop/mobile checks confirm the exact reported agentic-commerce request returns unavailable, produces no card, clears stale consent, and permits a subsequent explicit SEO audit for Agentic Commerce with exactly one correct-site card. Tests: `tests/audit-types.test.mjs`, `tests/audit-types-browser.mjs`; screenshots: `qa/audit-types-1920.png`, `qa/audit-types-390.png`. No full browser suite or cross-browser rerun was performed.
