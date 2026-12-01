# WSI+

![WSI+ desktop browser experience](WSI_plus_UX.png)

A browser-based digital marketing assistant with a rules-based conversation system and a simulated SEO audit workflow. It runs as a static React application. No LLM API, backend, database or authentication server is required.

## Technology

- **TypeScript / JavaScript**: Application logic, conversation routing, and session state.
- **React 19**: Interactive interface and reusable components.
- **HTML and CSS**: Three-pane layout, styling, animations, and responsive design.
- **Vite 6**: Development server and production build.
- **Phosphor Icons**: Interface icons.
- **Outfit**: Typography.
- **Node.js test runner**: Automated logic tests.
- **Playwright**: Automated browser testing, including Chrome/Chromium and WebKit. The latest panel alignment checks ran in Chrome and WebKit.
- **Conversation system**: Lightweight, rules-based intent recognition, predefined responses, contextual follow-ups, fallbacks, and retries. It runs entirely in the frontend without an LLM or backend. Session state changes during a conversation and clears on refresh.

## Develop

Use Node.js 24 and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the HTTP address printed by Vite. Opening index.html directly with a file:// address does not run this application correctly.

```sh
pnpm test
pnpm build
pnpm preview
```

The source was freshly installed, passed all 406 automated test groups, passed TypeScript checking, and rebuilt byte-for-byte into the verified December 1, 2026 deployment release. Browser test scripts may require Playwright browser installation; some historical evidence scripts contain machine-specific paths.

## Deploy to Web Server

Upload the complete **contents of dist/** into your website's `/semi/` directory:

```text
/semi/index.html
/semi/favicon.png
/semi/auditreport.pdf
/semi/assets/...
```

Keep files from the same build together. Serve through HTTP/HTTPS with normal JavaScript, CSS, font, image and PDF MIME types. Node.js is needed to develop/build, not to host the compiled site. Do not upload source, tests, node_modules or QA evidence.

The user-supplied report is `public/auditreport.pdf`; the build copies it alongside index.html. Report actions use this bundled file, avoiding cross-origin downloads. Every attempt uses the same fixed report.

## Behavior

- Pela Case is selected initially. Customer selection changes the logo and customer conversation.
- Audits can start from navigation, the chat suggestion or a recognized typed request. Explicit website requests may target sites outside the selector.
- Each attempt has an immutable site identity. Multiple attempts are allowed, including concurrent attempts for the same customer.
- Audit progress is simulated through seven stages. Stop ends a running attempt; completion displays the fixed PDF report.
- The rules-based chat distinguishes supported information requests from execution, retains session topic/target state and uses one focused question when clarification is necessary. It does not support unrestricted natural language.
- Conversation and task state exist in memory only. Refresh/reset/new sessions clear them. No localStorage, sessionStorage, model API or chat telemetry is used.
- Other visible tools remain clickable but do not have complete workflows.

## Source map

| Location | Purpose |
| --- | --- |
| `src/App.tsx` | React interface, chat, customer switching, menus and report actions |
| `src/conversation.ts` | Conversation routing and session state |
| `src/languageInput.ts`, `src/dialogue.ts`, `src/auditTopic.ts` | Input preparation, question purpose, references and topic evidence |
| `src/promptLibrary.ts`, `src/expandedSeo.ts`, `src/assistantResponses.ts` | Conversational response catalog |
| `src/audit.ts`, `src/AuditCards.tsx` | Audit parsing, progress, stop and completion |
| `src/PerformancePane.tsx`, `src/fixtures.ts`, `src/demo.ts` | Performance panel, sample data, customers and navigation |
| `src/*.css` | Layout, typography and responsive styling |
| `public/` | Images, bundled report and static files |
| `tests/` | Unit, conversation and browser regression tests |
| `scripts/` | Response inventory and appearance helpers |
| `docs/` | Conversation references, test plans, reports and archived research |
| `qa/` | Structured validation evidence; generated screenshots stay local |

Customer asset provenance is in `public/assets/logo-sources.json`. Blume is the skincare brand at blume.com; the selector retains the requested blume.ca label.

## Documentation

- [Response inventory](docs/conversation/CONVERSATIONAL-RESPONSES.md)
- [Test plan](docs/testing/CONVERSATIONAL-TEST-PLAN.md)
- [Audit history and limitations](docs/testing/CONVERSATIONAL-AUDIT-RESULTS.md)

- [Acceptance matrix](docs/testing/ACCEPTANCE-MATRIX.md)
- [Functional test report](docs/testing/FUNCTIONAL-TEST-REPORT.md)
- [Historical design audits and research](docs/archive/)

Historic QA reports document earlier iterations and should be read alongside the current source/tests. Passing authored cases does not guarantee recognition of every possible utterance.
