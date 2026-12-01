# WSI+ self-guided acceptance report

**November 27, 2026 — passed: 66/66 browser scenario groups, 18/18 unit tests, and clean TypeScript checks.** No failed application check or JavaScript runtime error remains in the executed suite.

This revision supersedes yesterday's inactive-control and one-active-run assumptions. All visible controls now act; nonempty submissions stay available during audits, and each intentional request creates an independent run.

| Engine | Version | Scenario groups |
| --- | --- | --- |
| Chromium | 158.0.8127.88 | 22/22 passed |
| Firefox | 153.0 | 22/22 passed |
| Webkit | 26.5 | 22/22 passed |

The [results](</Users/gregfields/Desktop/WSI Plus/qa/functional-results.json>) identify the tested production and lifecycle source hashes. The [acceptance matrix](</Users/gregfields/Desktop/WSI Plus/ACCEPTANCE-MATRIX.md>) maps the current requirements.

Verified behavior includes:

- All six customer names/aliases, pasted URLs, blume.com, conversational requests and repeat phrases route correctly. Unsupported, conflicting, multiple-target and negated requests clarify without silent fallback.
- Concurrent same-customer attempts retain independent timing/history and immutable site labels on both cards. Double-click is one gesture; intentional repeated submissions remain separate. Older cards do not steal scroll position or keyboard focus.
- All task, suggestion, analytics and profile controls respond. Outside-SEO actions acknowledge scope honestly; identity/directory/account panels use the supplied contact, and Sign Out clears local session state without fake authentication.
- Reload, persisted-page restoration and fresh sessions clear session state without onboarding or a required manual reset. Pending share/report/refresh callbacks cannot restore stale UI. Timers are disposed on completion, reset and actual React unmount.
- Reference geometry, six logos/aspect ratios, responsive views, keyboard behavior, reduced motion, CSV, and fixed-report open/download/share transport remain verified. Real 21-second runs and strict 21,000ms controlled boundaries passed in each engine.

## Visual evidence

[Progress](</Users/gregfields/Desktop/WSI Plus/qa/functional-chromium-progress.png>) · [Completion](</Users/gregfields/Desktop/WSI Plus/qa/functional-chromium-complete.png>) · [Profile menu](</Users/gregfields/Desktop/WSI Plus/qa/functional-chromium-profile.png>) · [Mobile progress](</Users/gregfields/Desktop/WSI Plus/qa/functional-chromium-mobile-progress.png>)

Compared against the supplied [progress](</Users/gregfields/Desktop/WSI Plus/qa/reference-seo-progress.png>), [completion](</Users/gregfields/Desktop/WSI Plus/qa/reference-seo-complete.png>) and [profile](</Users/gregfields/Desktop/WSI Plus/qa/reference-profile.png>) references. Styling is preserved; site captions are the requested addition. No initial onboarding/footer copy was added.

## Delivery and remaining dependency

The 27-file [deployment ZIP](</Users/gregfields/Desktop/WSI Plus/wsi-plus-prototype.zip>) was independently verified for exact path/byte parity with the tested build, clean CRC and every [manifest hash](</Users/gregfields/Desktop/WSI Plus/qa/build-manifest.json>). No test PDF is included.

ZIP SHA-256: `04f7b9b6ed9ad802b06564c963a9daed10e63d7db1eb9b50af33d98d1bf69310`.

The [canonical PDF](https://wsiventures.com/semi/auditreport.pdf) remains an accepted external publication dependency. **Real report availability/content was not verified.** Isolated fixtures prove URL/transport identity across all six customers and repeated attempts, not the unpublished report itself. The model remains simulated with no LLM/backend or live marketing integration.

Reload checks preserve native NavigationTiming because fake clocks mask those entries. Audit timing remains strictly controlled separately. Engine-based responsive and page-cache contract tests are not physical-device or formal accessibility certification.
