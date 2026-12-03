# WSI+

![WSI+ desktop browser experience](WSI_plus_UX.png)

A browser-based digital marketing assistant with a rules-based conversation system and live SEO audits. The React frontend uses a private PHP service to review public website pages and generate site-specific PDF reports. No LLM API, database or user authentication server is required.

## Technology

- **TypeScript / JavaScript**: Application logic, conversation routing, and session state.
- **React 19**: Interactive interface and reusable components.
- **HTML and CSS**: Three-pane layout, styling, animations, and responsive design.
- **Vite 6**: Development server and production build.
- **PHP**: Live website collection, bounded audit jobs, and PDF generation with Dompdf.
- **Phosphor Icons**: Interface icons.
- **Outfit**: Typography.
- **Node.js test runner**: Automated logic tests.
- **Playwright**: Automated browser testing, including Chrome/Chromium and WebKit. The latest panel alignment checks ran in Chrome and WebKit.
- **Conversation system**: Lightweight, rules-based intent recognition, predefined responses, contextual follow-ups, fallbacks, and retries. It runs entirely in the frontend without an LLM or backend. Session state changes during a conversation and clears on refresh.

## Develop

Use Node.js 24 and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev --port 4180
```

For live audits, install the PDF dependency with `python3 scripts/install-pdf-dependency.py`, configure private `server/config.php` using `server/config.example.php`, and run `WSI_AUDIT_PRIVATE="$PWD/server" php -S 127.0.0.1:4181 -t public` in a second terminal. The Vite development server proxies `/api` to this PHP service.

Open the HTTP address printed by Vite. Opening index.html directly with a file:// address does not run this application correctly.

```sh
pnpm test
pnpm build
pnpm preview
```

The December 2, 2026 update passed 407 automated tests, TypeScript checking, the production build, and PHP engine checks. Chrome image-swap checks passed across desktop/mobile sizes and both motion preferences. The hosted `/plus/` deployment completed a real audit, downloaded a valid PDF, and passed Stop and refresh checks. WebKit verification for this update remains incomplete; Google PageSpeed is unconfigured. Browser test scripts may require Playwright browser installation; some historical evidence scripts contain machine-specific paths.

## Deploy to Web Server

Deploy the complete frontend build and PHP entry point to `/plus/`, and install the backend outside `public_html`:

```text
public_html/plus/index.html
public_html/plus/favicon.png
public_html/plus/assets/...
public_html/plus/api/index.php
wsi-plus-private/service.php
wsi-plus-private/engine.php
wsi-plus-private/report.php
wsi-plus-private/cleanup.php
wsi-plus-private/config.php
wsi-plus-private/assets/...
wsi-plus-private/vendor/...
wsi-plus-private/data/
```

Keep files from the same build together. Configure the API entry point's private-service path, private secrets, writable report storage, PHP extensions, and a ten-minute cleanup cron job. Node.js is needed to develop/build, not to host the compiled site. Do not upload source, tests, node_modules or QA evidence into the public website.

See [Live audit deployment](docs/deployment/LIVE-AUDITS.md) for complete setup, staging, and rollback instructions. The old bundled `public/auditreport.pdf` is a historical asset; live audits generate their own reports and do not use it as a fallback. The staging packaging script excludes it.

## Behavior

- Pela Case is selected initially. Customer selection changes the logo and customer conversation.
- Audits can start from navigation, the chat suggestion or a recognized typed request. Explicit website requests may target sites outside the selector.
- Each attempt has an immutable site identity. Multiple attempts are allowed, including concurrent attempts for the same customer.
- Audits run through five live phases and generate a site-specific PDF. Unknown company names prompt for a URL. Stop cancels an attempt; failed audits report the actual limitation.
- The working bear GIF swaps with the idle GIF during an active audit, using matching 560 × 379 artwork and shared circular framing. Device/prototype reduced-motion settings use corresponding still images.
- The rules-based chat distinguishes supported information requests from execution, retains session topic/target state and uses one focused question when clarification is necessary. It does not support unrestricted natural language.
- Browser conversation and task state exist in memory only and clear on refresh/reset. Private server jobs and reports expire; completed report links are valid for one hour. No localStorage, sessionStorage, model API or chat telemetry is used.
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
| `public/` | Images, API entry point and static files |
| `server/` | Private audit engine, PDF renderer, configuration example and report assets |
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
