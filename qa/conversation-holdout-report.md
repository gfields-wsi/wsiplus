# Independent conversational hold-out audit

Frozen corpus v1: 49 requirements-derived cases, created without inspecting production routing expressions. SHA-256 of `tests/conversation-holdout.test.mjs`: `86ad5d17c00d9283fb3fe98057452c657712d50712d373373909e23ea0059237`.

Initial result: **27 passed, 22 failed**. Baseline: [results](conversation-holdout-baseline.json). The corpus remains frozen while application fixes are made.

| Priority | Cluster | Minimal reproduction | Required behavior |
|---|---|---|---|
| High | Information becomes execution | “I'd love a plain-English explanation of SEO audits” | Informational explanation; no audit |
| High | Decline becomes execution | “Hold off on the SEO audit for now” | No execution, clear pending consent |
| High | Repair retains consent | Deferred audit → “No, that's not what I was asking” → “sure” | No execution |
| High | Phantom audit sites | “Please carry out an SEO audit for Miik” | Only miik.ca, no “carry out” site |
| High | Plural/multi-target parsing | “Please run SEO audits on first.example and second.example” | Exactly the two sites, no “audits” target |
| Medium | Informational semantic coverage | “How frequently does a changing website need an audit?” | Relevant cadence explanation |
| Medium | Compound coverage | “What is CTR, what is CPC, and how are they different?” | Both metrics addressed |
| Medium | Procedural reference | Scope explanation → “Where do I click to begin?” | Relevant UI start guidance, no execution |
| Medium | Target correction | example.net scope → “Actually, I meant Miik rather than example.net.” → “Can you run one?” | Only miik.ca |

Other preserved controls include unsupported audit types, explicit arbitrary-brand targets, URL normalization, safe fresh references, unrelated topic switches, reset, and the previously approved audit-value → “tell me more” execution behavior. That last behavior remains an explicit legacy exception to ordinary informational follow-ups; it was not silently removed.

This is a bounded conversational audit, not proof of unrestricted natural-language understanding. Initial results do not constitute acceptance. A frozen-corpus rerun and six cross-engine browser flows are pending application fixes.

## Final independent verification

**49/49 frozen cases passed**, with no changes to the corpus or its expectations. The file hash above was rechecked after fixes. The original 27-pass/22-failure baseline remains available separately; current results are [here](conversation-holdout-results.json). All initial failure clusters are closed in this bounded corpus.

**6/6 production-browser flows passed**, with zero application anomalies observed:

| Engine | Viewports | Initial audit entrypoint | Result |
|---|---|---|---|
| Chromium | 1920×1080, 390×844 | Typed request | 2 passed |
| Firefox | 1920×1080, 390×844 | Left navigation | 2 passed |
| WebKit | 1920×1080, 390×844 | Suggestion chip | 2 passed |

Every flow exercised held-out informational/decline/repair cases, exact target correction, compound metric answers, contextual procedural guidance, and consent boundaries. It then verified all of the following:

- Informational input during an active audit retains the same sole run ID.
- Stop freezes progress, including after 30 seconds of controlled browser time, with no report from that stopped attempt.
- A new explicit external-site retry completes after 21 seconds plus the presentation transition, retaining `example.net`.
- The actual Download button produces the bundled PDF without transport fixtures. Every downloaded document matches the supplied file, SHA-256 `2a5b7ae63a535c4b29dbc59494ab8ae74887d657cfa445b45aa6da06556e3195`.
- Reload clears cards and pending consent. Local storage, session storage, cookies, and Cache Storage remain empty.

Browser evidence: [machine-readable results](conversation-holdout-browser-results.json), screenshots `conversation-holdout-{chromium,firefox,webkit}-{1920,390}.png`. Reproduction: `tests/conversation-holdout-browser.mjs` with the production preview at port 4173 and the installed browser runtimes.

No test assertions were weakened to obtain the final result. Browser audit timing used the controlled clock; PDF delivery used the actual local HTTP/file path. The approved audit-value “tell me more” action remains the documented exception. This result establishes the tested boundary, not exhaustive understanding of unrestricted language.
