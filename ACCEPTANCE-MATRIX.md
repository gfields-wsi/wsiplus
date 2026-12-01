# WSI+ functional acceptance matrix

Independent acceptance record for the November 27 self-guided refinements to the simulated SEO audit plan. This document supersedes earlier acceptance counts for functionality that has since changed. A source declaration or test assertion does not by itself establish visual or cross-browser acceptance.

Status: **November 27 implementation acceptance passed: 66/66 browser scenario groups, 18/18 unit tests, TypeScript clean. This supersedes yesterday’s inactive-control and one-active-run assumptions.** Latest user steering authorizes wiring `https://wsiventures.com/semi/auditreport.pdf` before its publication. Actual report availability/content was not verified in this run. Real report content remains a publication dependency; canonical open/download/share wiring can be tested independently with clearly isolated transport fixtures that are never delivered as a report.

| ID | Agreed requirement / acceptance scenario | Evidence | Status |
| --- | --- | --- | --- |
| UI-01 | Preserve approved three-pane layout, pale 3% blue sides, Outfit, Phosphor, supplied branding/mascot/artwork, exact green revenue triangle; no extra copy or footers | Existing reference geometry checks plus independent screenshots at 1920×1080 | Passed in all three engines |
| UI-02 | Retain progressive “Task WSI+” composer, empty-input guard, Shift+Enter, analytics CSV/share/refresh, utility dialogs and reduced-motion support | Controlled helper at 0/330/990 ms; CSV with 10 rows; section URL; refresh feedback; named keyboard dialogs; still/GIF preference behavior | Passed in all three engines |
| UI-03 | Reference dimensions: 768px chat; WSI 125×52; user 62×62; Pela 92×34; bear 100×100/top 62; identity 140×70; suggestions 190×150/radius 40px/dashed 1pt; composer bottom 62 | Browser geometry, computed styles, and source declaration for fractional-pixel border | Passed in all three engines |
| UI-04 | Five default marketing functions with icons; bottom Support/Billing/Settings; Outfit and Phosphor throughout | Navigation count/labels, utility dialog checks, bundled font/icon source and screenshots | Passed in all three engines |
| UI-05 | Ten product rows with sessions, conversion percentages and gross sales; two section action sets at black 33%; tall traffic and horizontal agent/revenue cards | Row/header/action checks, computed icon color, card bounds and source grid layout | Passed in all three engines |
| SEO-01 | Nav Conduct SEO Audit starts selected customer's audit | Trigger nav; verify run/customer identity and working status | Passed in all three engines |
| SEO-02 | Conduct SEO Audit suggestion starts same workflow | Fresh session; trigger suggestion | Passed in all three engines |
| SEO-03 | Typed “Conduct an SEO audit” uses selected customer | Submit text; verify current customer/run | Passed in all three engines |
| SEO-04 | Typed “Audit pelacase.com” recognizes domain and selects matching workspace | Begin from another customer; verify domain routing | Passed in all three engines |
| SEO-05 | Unsupported domain clarifies without starting an audit | Submit unsupported host; verify clarification and no progress/run | Passed in all three engines |
| TIME-01 | Seven stages each last 3 seconds, total 21 seconds | One real elapsed-time run with boundary observations, plus controlled browser clock | Passed in all three engines |
| TIME-02 | Exact stage order: Crawling & Scanning; Reviewing Analytics; Auditing Health UX; Evaluating Content; Inspecting Links & Structure; Assessing Off-Page Authority; Benchmarking | At each stage boundary compare visible/accessible labels | Passed in all three engines |
| TIME-03 | Supplied translucent navy progress surface contains 7 bars; only active stage progresses; completed stages show checks | Screenshot + progressbar semantic attributes at partial/boundary times; source pixel RGBA(0,77,117,13) | Passed in all three engines |
| TIME-04 | No completion before 21 seconds; completion at 21 seconds | Controlled clock immediately before/at total duration | Passed in all three engines |
| RUN-01 | Every intentional request creates an independent audit, including concurrent requests for the same customer | Stagger same-customer runs; verify distinct IDs, independent progress and completion | Passed in all three engines |
| RUN-06 | Typed recognized target selects its customer and starts a new independent run even if another run is active | Route from another workspace to active Pela; verify target selection, new ID and both retained runs | Passed in all three engines |
| RUN-02 | Audit continues in background while switching customers; status reflects selected workspace | Advance clock before/after switching; return to completed run | Passed in all three engines |
| RUN-03 | Each of 6 customers owns separate chat/run history | Start audits in multiple accounts; verify all isolation and selected status | Passed in all three engines |
| RUN-04 | New audits may start after completion; previous completion cards remain | Complete and restart; verify distinct run IDs and retained results | Passed in all three engines |
| RUN-05 | Every marketing action and suggestion remains active; outside-SEO actions give a concise scope acknowledgement without fake tool output | Invoke every navigation/suggestion control; verify visible acknowledgement and no fabricated SEO run | Passed in all three engines |
| REPORT-01 | Completion is “SEO Audit Report” with CheckCircle, ShareNetwork, DownloadSimple | Completion DOM/accessibility and screenshot inspection | Passed in all three engines |
| PDF-01 | Report targets canonical user URL; real content never generated/invented | Verify actual live response separately from fixture-based transport tests | **Accepted external publication/content dependency** |
| PDF-02 | Clicking completed report opens canonical URL in new tab | Observe popup/new-page navigation target; isolated response interception verifies wiring only | Passed in all three engines |
| PDF-03 | Download fetches canonical URL, validates PDF, downloads same bytes; unavailable response shows fallback | Isolated blank transport fixture bytes/hash and 404/non-PDF response; no fixture enters delivery files | Passed in all three engines |
| PDF-04 | Share sends canonical URL via native share, clipboard, then selectable manual fallback | Mock native success/cancel, clipboard success/denial; verify exact canonical URL | Passed in all three engines |
| PDF-05 | Every customer and repeated completed attempt uses the same fixed report | Complete all 6 and repeat Pela; compare all 7 link targets and download byte hashes through isolated transport fixture | Passed in all three engines |
| CUSTOMER-01 | Default pelacase.com; options ugmonk.com,kadenandkai.com,miik.ca,blume.ca,blackblocksgame.com | Verify six unique IDs/domains and selection behavior | Passed in all three engines |
| CUSTOMER-02 | All six selected customers display their local logos while preserving artwork aspect ratio | Each image decodes and uses computed object-fit:contain; default Pela remains 92×34; brand-specific boxes preserve source proportions | Passed in all three engines |
| BRAND-01 | Customer logo reflects selected brand | Six local assets; user confirmed Blume skincare (blume.com); official skincare wordmark is bundled while selector retains requested blume.ca | Passed in all three engines |
| MENU-01 | Avatar menu displays supplied photo, John Smith, jsmith@wsi.ai | Inspect menu content/image | Passed in all three engines |
| MENU-02 | All profile rows are active: identity, known directory contact, current-account panel/Continue, and local Sign Out reset; no real authentication | Invoke each row and its panel controls; verify known identity and local-only outcomes | Passed in all three engines |
| MENU-03 | Menu supports keyboard opening/traversal/Escape, outside dismissal, focus restoration | Keyboard focus sequence and click outside | Passed in all three engines |
| RESPONSIVE-01 | Desktop/tablet/mobile access all active workflow controls; no page horizontal overflow | 1920×1080, 1440×900, 1024×768, 390×844, plus 320×568 and 844×390 screenshots and bounds | Passed in all three engines |
| RESPONSIVE-02 | Opening drawer then crossing responsive breakpoint restores usable state | Resize while nav/performance drawer open; verify no stranded inert panes/hidden focus | Passed in all three engines |
| A11Y-01 | Drawers trap keyboard focus, close with Escape, restore focus; dialogs named | Full forward/backward focus cycle plus accessibility attributes | Passed in all three engines |
| A11Y-02 | Progress is accessible with stage names and current/min/max values; ready/working reflects selected account | Inspect role/aria values during run | Passed in all three engines |
| CLEANUP-01 | Browser reload and persisted page-cache restoration implicitly cancel all runs and clear all session state to default Pela | Restore/reload with multiple runs and UI state; advance clocks; verify no ghost run, stale hash, share/error/menu state | Passed in all three engines |
| CLEANUP-02 | New sessions start clean without onboarding or a required manual reset | Open fresh context; verify default customer and no retained history/hints | Passed in all three engines |
| CLEANUP-03 | Unmount cleans timers; no callbacks after teardown | Controlled clock/instrumented lifecycle check where available | Passed in all three engines |
| STATIC-01 | No backend/model calls, credentials, tracking, or authentication; simulation only | Network capture and source inspection | Passed in all three engines |
| STATIC-02 | Local bundled assets and root/subdirectory static hosting | Build root and /wsi-plus/ loads with no asset errors | Passed in all three engines |
| SEO-06 | Route all six brand names, approved aliases, supported pasted URLs and blume.com; accept conversational, repeat and audit/SEO/check/review/scan/analyze/assess phrasing | Independent parser table plus browser integration | Passed in all three engines |
| SEO-07 | Bare brand-only/unrelated text, unsupported companies/domains, distinct targets, domain/name conflicts and negated requests clarify rather than fall back | Known/unknown mixed target cases and negative controls | Passed in all three engines |
| REPORT-02 | Both audit cards show the immutable canonical site captured for that run | Visible .audit-site and data-site before/after switching and completion; Blume alias remains blume.ca | Passed in all three engines |
| RUN-07 | Nonempty composer and task controls stay active while audits run; pointer double-click produces one gesture request, intentional repeats produce separate runs | Submit/click while running, staggered starts and dblclick comparison | Passed in all three engines |
| RUN-08 | Older concurrent cards do not steal viewport or keyboard focus | Advance an older run's stage boundary while the newest run's stage is unchanged; compare scroll/focus | Passed in all three engines |
| SESSION-01 | Incoming first-visit analytics links retain meaningful targeting; reload or persisted pageshow clears stale hash/defaults to Pela | Direct hash navigation, reload and page-cache restore scenarios | Passed in all three engines |
| UI-06 | No onboarding or new initial helper/footer copy; scope explanations appear only after relevant interaction | Initial DOM/text and interaction assertions | Passed in all three engines |
| RUNTIME-01 | Chromium engine | Chrome 158.0.8127.88 launches with permitted escalation | Passed in all three engines |
| RUNTIME-02 | Firefox engine | Official Firefox 153.0 installed to temporary Playwright cache and launched successfully | Passed in all three engines |
| RUNTIME-03 | WebKit engine | Official WebKit 26.5 installed to temporary Playwright cache and launched successfully | Passed in all three engines |

## Validation boundaries

- Actual report-content acceptance requires publication at the canonical URL or a supplied file. Per latest user steering, publication is an external dependency rather than an implementation blocker. Blank isolated transport fixtures may verify download mechanics but never prove real report availability/content.
- Real 21-second timing and controlled-clock boundary tests are separate checks. Neither substitutes for the other.
- A runtime that cannot launch is recorded as blocked, not skipped-as-passed. Engine availability was probed before implementation.
- Later approved visual-fidelity choices (including very small reference typography and removed footers) remain intentional tradeoffs, not silently reverted by test changes.
- Tests are stored in `tests/functional-acceptance.mjs`; machine-readable evidence is recorded in `qa/functional-results.json` with per-engine pass/fail/blocked results.

## Final definition of done

All implementation rows passed the updated active-control, flexible-routing and concurrent-run scope. PDF-01 remains the single accepted external publication/content dependency; it is not an application failure. No substitute report or test PDF fixture is included in the deployment ZIP.

The tested production index and both lifecycle source hashes match current files. The 27-file ZIP has exact path/byte parity, clean CRC and verified manifest hashes. See `FUNCTIONAL-TEST-REPORT.md` for the final November 27 results and clickable evidence.

## Updated performance design — 27 November 2026

This approved design supersedes earlier requirements for the Top Visiting Agents card, initially displaying ten purchase rows, white analytics card backgrounds, and the 30/40/30 desktop layout.

- Desktop panes: equal 25% sidebars and primary 50% chat; chat reading/composer width capped at760px.
- Five purchase rows initially; keyboard-operable View all10 / Show top5 toggle; switching customers collapses it.
- Table headers: Product, Sessions, Conversions, Sales. Existing table font sizes retained.
- Weekly Web Traffic: full-width, single-colour seven-day chart, on the pane background.
- Weekly Revenue $12,956.23 ▲36%; Monthly Revenue $62,849.71 ▲16%; filled Phosphor triangle in #03A549.
- No Top Visiting Agents section or white analytics card containers.
- Both section action sets remain active with Refresh, Download and Share titles. Performance CSV includes weekly/monthly metrics and traffic; purchases CSV includes all10 products.
- Independent performance scrolling and internal table scrolling on narrower widths; no page-width overflow.
- Existing customer logos, profile flyout anchoring, SEO audit entry/stop/completion and chat appearance retained.

## Rule-based conversation — 27 November 2026

- Browser-only intent matching and curated replies; no LLM API or conversation service.
- Greetings/small talk/acknowledgements do not mention SEO or initiate a task.
- Explicit capability requests explain available functions and prototype scope; SEO questions explain instead of starting audits.
- Broad website requests ask a goal; relevant search/traffic concerns offer an audit and require confirmation.
- Yes/go-ahead only confirms a pending offer. No/negative requests clear it. Customer clarification accepts supported names/domains without falling back from unknown targets.
- Progress replies use actual audit state; typed stop/cancel freezes current-customer tasks.
- Context is in React memory only: refresh, Reset, new browser context and restored bfcache sessions clear it. Customer switching clears pending conversational context. No localStorage/sessionStorage, cookies, Cache Storage or service worker used for conversation.
- Unknown input receives a quoted, specific clarification rather than repeating an audit prompt.


## Conversational revisions, 27 November 2026

These requirements supersede earlier customer-only routing and confirmation gates.

- All conversational replies exclude em dashes and command-like opening instructions.
- R009, R013, R016, R021, R026, R028 and R033 use the reviewed wording in CONVERSATIONAL-RESPONSES.md.
- R022, R025, R030 and R032 are replaced by immediate audit actions.
- Arbitrary websites, unconfigured brand names and multiple sites can be audited without confirmation. URL ports, paths, queries and fragments do not create extra targets.
- P008, P010 and P012 use the revised copy; P012 follow-up starts the audit and preserves its named site.
- Refresh clears conversation context and leaves browser storage empty.
- Validation: 97 automated unit tests pass; TypeScript and production build pass. Independent browser results are recorded in qa/any-site-browser-results.json.


## Deferred audit context

An explicit audit request that asks for an explanation first retains its original target as a pending audit. Scope, duration and clarification replies preserve that task. An affirmative response starts it; cancellation, fresh memory and refresh discard it. Pure educational questions do not create pending audit consent. Validation: 104/104 unit tests, TypeScript check and production build pass.


## Uncertainty and exploration

Replies such as “I’m not sure yet”, “I don’t know yet” and “just exploring” receive a supportive, non-steering acknowledgement. They do not create a task or leave earlier audit consent pending. Specific SEO questions remain distinct from general uncertainty. Validation: 109/109 unit tests and TypeScript/production build pass.


## New-user utterance reference coverage

Reference: new_user_utterances_fallback_guidance.md, supplied 27 November 2026.

- Direct audit requests cover explicit domains, selected customer, arbitrary brand, problem-focused scope, homepage checks and status-style requests. Each action acknowledges its target and shows progress without extra confirmation.
- Broader marketing, prospecting, outbound, account summary/context, campaign and competitor questions receive relevant responses with honest tool boundaries.
- Traffic, indexing, low clicks, speed, rankings and organic leads receive cautious guidance without invented findings.
- Orientation, prompting, editing/integration boundaries, privacy, identity and examples respond without changing tasks.
- Compound cancellation stops; conversational repair clears consent. Greetings and uncertainty remain non-steering.
- A site/customer without a task prompts for intent and retains the target for a later affirmative. Unknown SEO topic phrasing routes to matching guidance with a contextual page question.
- Consecutive unmatched inputs use distinct, non-steering responses. A successful response resets the miss count. Diagnostics retain the raw input, active site and prior response ID for at most 20 unmatched turns in session memory only. Refresh/reset/customer switch clears this memory.
- Supplied draft imperatives and audit-steering warm-up/fallback wording were adapted to the user's earlier copy and discoverability requirements. No telemetry, persistent storage, API or LLM service was added.
- Validation: 134/134 automated unit tests pass, TypeScript check and production build pass. Independent browser coverage recorded in qa/new-user-guidance-browser-results.json.


## Bundled report delivery

The user-supplied PDF is bundled at the application root. Open, Share and Download resolve the same-origin file relative to the deployment folder. Production builds and the hosting ZIP include the exact supplied PDF bytes; no cross-origin permission is needed for the local preview.


## Appreciation and mixed courtesy/task input

Appreciation after thanks and other bounded positive feedback receive a warm acknowledgement without steering or starting a task. Negative feedback is not classified as praise. Courtesy preceding an explicit audit is consumed before parsing targets, so it cannot create an extra site or swallow the task. Validation: 139/139 unit tests, TypeScript and production build pass.


## Audit tool classification

Requested audit types are resolved before website/entity parsing. Agentic Commerce and other unavailable specialist audits receive an unavailable-tool reply and cannot silently execute SEO. Rejection clears pending consent. Generic and explicit SEO audits continue to accept arbitrary target websites or brands. Validation: 146/146 unit tests, TypeScript/production build, independent desktop/mobile browser flows pass.


## Expanded SEO audit context

All 26 supplied topics and 62 exact utterances are covered by independent regression tests. Questions remain informational even with an earlier offered or deferred audit; educational follow-ups keep their topic. Specific answers take precedence over broad keyword answers. Explicit audit requests containing scope terms still produce one correct target without phantom sites. Updated copy excludes em dashes, added time estimates and unsupported factual guarantees.

Production build, TypeScript and full unit suite pass. Independent browser verification is recorded in qa/expanded-seo-browser-results.json.


## Shared greetings, informational requests and audit references

Greeting prefix handling is shared across conversation routing, prompt matching, direct audit parsing and tool-type classification. Common North American/European greeting forms, punctuation, repeated greetings and WSI+ addressing are covered with English requests; this does not claim general multilingual Q&A. Greeting-only messages remain acknowledgements.

Scope, need and explanation questions remain informational. Walk-through, talk-through, overview, breakdown, nominal explanation, and show-me-how requests cannot become SEO execution. Unknown audit-type qualifiers are not inferred from information-seeking questions. Explicit requests such as “Will you run an SEO audit for Miik?” still execute immediately for the right site.

Short references such as “why do I need one?”, “what does it involve?”, duration and cadence are resolved only with a tracked audit topic or deferred audit. Known/external target sites are retained across informative turns. “Can you run one?” invokes that site, while fresh or unrelated context cannot invent an audit. Refresh clears context.

Validation: 235/235 unit tests, TypeScript check and production build pass. Independent desktop/mobile browser checks cover the exact reported exchanges and multi-turn external-site retention.


## Dialogue continuity rather than transcript-specific replies

Topic, topic family and target site persist independently of action consent. Ordinary acknowledgements and help requests retain focus; explicit topic changes update it, incompatible tools clear it, and reset/refresh clear all state. Audit invocation and stopping do not erase conversational focus.

The shared dialogue layer classifies short follow-up intent (how, why, help, more) and uses catalog topic relationships or the topic’s explanatory follow-up. It does not require an exact prior transcript. An unresolved fresh follow-up asks for context. Informational compound questions are split into clauses and answered in order, using context established by preceding clauses without executing a task.

Regression coverage includes the reported three-turn compound scope/need→help→but-how exchange, unrelated CTR/ROAS topics, technical resource names, external-site retention, task-consent guards and fresh memory. Validation: 246/246 unit tests, TypeScript and production build pass.


## Learning intent and subject-based answer resolution

Learning/understanding/curiosity intents are shared by informational classification and direct task parsing. If an informational request clearly names SEO audits but misses a curated question pattern, it resolves to the audit scope answer rather than generic repair. More-specific topic answers retain precedence. Singular/plural subjects, gerunds, contractions, regional greetings and indirect learning phrases are tested. Explicit execution remains separate, including help with conducting an audit. Validation: 254/254 unit tests, TypeScript check and production build pass; independent desktop/mobile checks cover actual UI behaviour.


## Procedural references

The domain-neutral follow-up classifier recognises procedural how-questions with references (that/it/one), show-me-how and next-step requests. Catalog relationships provide the relevant topic's instructions rather than treating a question as execution. Audit instructions describe the navigation, suggestion and typed-request entry points. Unrelated topics stay on their own guidance, and fresh references request clarification. A deferred audit retains topic, target and pending consent through explanations; the procedural question itself never executes it. Validation: 262/262 unit tests, TypeScript and production build pass; independent desktop/mobile browser checks cover the reported sequence.


## Approved intent-expansion mappings

All 59 supplied utterances are covered under revised safe mappings. WHY/HOW/WHAT/IS symptom questions remain informational; explicit diagnostic commands execute. Questions no longer auto-start through the old SEO-looking/external-traffic exceptions. Report operations are separate from audit execution and require an appropriate completed report. Generic operations select the latest completed report; explicit site references are respected. Progress uses named fields. Direct integrity questions accurately describe simulated progress and the fixed PDF. Summarization remains deferred and no canned findings are supplied. Validation: 357 automated test groups and six final browser flows pass; the supplied PDF remains byte-identical.


## Laptop Sales Performance visibility

Fixed short desktop clipping with a viewport-height chart and reduced vertical spacing at 1200–1699px widths / up to 950px heights. The full default sales section remains visible with a 54px bottom inset; expanded purchases remain reachable through panel scrolling. Existing 1920x1080 rules are unchanged. Visible laptop side insets account for the 1px divider.

Independent browser verification: 8/8 Chromium/WebKit cases at 1512x860, 1512x898, 1440x800 and 1920x1080. Assertions cover revenue visibility, 54px bottom inset, equal content side insets, no document overflow and expanded-ten-row reachability. Reproduce with tests/laptop-performance-check.mjs; evidence in qa/laptop-performance-results.json and matching PNGs. TypeScript and production build pass.


## Laptop footer alignment update

The user's subsequent alignment request supersedes the laptop 54px inset above. At 1200–1699px widths and up to 950px heights, the centre composer and right revenue footer now use the unchanged left navigation's 22px bottom inset. The 1920x1080 reference remains unchanged. Shared laptop CSS variable: --laptop-bottom-inset. Primary1512x860 check: navigation last button, composer and revenue footer all end at y838.

Independent verification: 8/8 Chromium/WebKit viewport checks pass; all three laptop anchors share 22px (WebKit subpixel rounding within0.02px). Reference geometry, expanded purchases, side insets and document overflow checks pass. Evidence: qa/laptop-performance-results.json and qa/laptop-performance-report.md.


## Visible laptop footer correction

The container-based22px comparison above missed the Settings control's internal spacing. Laptop centre composer/right revenue now use31.5px, matching the unchanged Settings SVG bounds (22px outer navigation inset +9.5px within the44px control). Tests now compare those visible icon bounds rather than the invisible button edge. The left navigation and1920 reference remain unchanged.

Final independent8/8 Chromium/WebKit checks pass using Settings SVG bounds: laptop SVG/composer/revenue31.5px; left button22px unchanged. Expanded reachability and reference layout pass. Evidence updated in qa/laptop-performance-results.json.
