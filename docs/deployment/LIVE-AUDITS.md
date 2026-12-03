# Live SEO audit service

The frontend requires the PHP service. There is no simulated mode or fixed-PDF fallback.

## Build and local verification

Use Node.js 24 for the frontend and PHP 8.3/8.4 for service validation. The code uses PHP 8.1-compatible syntax; the hosting account currently selects 8.1, so verify supported-runtime availability for the staging directory with the host before production rollout. Do not change a shared domain runtime without checking its other applications.

1. Run `python3 scripts/install-pdf-dependency.py` to install the pinned official Dompdf distribution, including its licenses. Dependencies are packaged in the deployment, not committed to Git.
2. Copy `server/config.example.php` to ignored `server/config.php`. Set separate random 64-character secrets, a private writable storage path, and an optional Google PageSpeed Insights key. Never commit this configuration.
3. Run `node --test tests/*.test.mjs`, `php tests/php-engine.php`, `pnpm build`.
4. Serve `dist/` with PHP and set `WSI_AUDIT_PRIVATE` to the absolute `server/` directory. Run `TEST_URL=http://127.0.0.1:4180/ node tests/live-audit-browser.mjs` and the panel alignment test against the same address.

For Vite development, start the PHP backend from the source directory with `WSI_AUDIT_PRIVATE="$PWD/server" php -S 127.0.0.1:4181 -t public`, then run `pnpm dev --port 4180` in another terminal. Vite proxies `/api` to that backend, preserving the browser host for the service's origin check. Both processes must remain running for live audits.

## Existing-account staging deployment

Run `python3 scripts/package-live-audit.py` after building. It creates `CURRENT-RELEASE/LIVE-AUDIT-STAGING/WSI-Plus-Live-Staging.zip` and a complete SHA-256 file manifest. Extract the ZIP in the cPanel **home directory**, not inside public_html. It installs:

- `public_html/plus-live-staging/`: isolated frontend, assets, and PHP entry point.
- `wsi-plus-live-staging-private/`: service, local WSI logo, PDF dependency, private configuration and runtime storage.

Keep private directory/configuration readable only by the account. The existing `/plus/` website is not replaced. Test the staging URL at `https://wsiventures.com/plus-live-staging/`.

The protected `api/index.php?action=health` endpoint accepts the configuration's admin key only in the `X-Audit-Admin` header. Check PHP version, cURL, DOM, SimpleXML, mbstring, GD, writable storage, PDF library and Google configuration. Never publish phpinfo or place secrets in query strings.

Run actual audits from this hosting account for the study websites to verify outbound HTTPS, DNS, robots handling, report creation, browser open/download and observed runtime. Google failure must not block reports. An inaccessible requested page must fail honestly. Configure a cron job every ten minutes using the account's matching PHP CLI binary and the absolute `wsi-plus-live-staging-private/cleanup.php` path. Requests also enforce report expiry and perform cleanup.

## Google PageSpeed Insights setup

Create/select a Google Cloud project, enable PageSpeed Insights API, and create a key restricted to that API (and the hosting egress IP where stable). Set `google_key` in the private configuration. Do not put the key in frontend code, a public config file, the README or a URL shared with participants. No paid provider or LLM is used. Without a key, this optional check is explicitly unavailable. Lab data is labeled as lab data; CrUX/field Core Web Vitals are not claimed by this implementation.

## Job and report contract

POST JSON to `api/index.php?action=create|advance|status|cancel` with a fresh in-memory 64-hex `X-Audit-Session` value. Creation accepts `{url, clientId}` and returns `{job, token}`. Other operations accept `{id}`. Creation is idempotent within the session/clientId pair and rejects a different target for that pair. Every later operation checks ownership.

Report URLs use `action=report&id=...&token=...`, with `download=1` for attachment delivery. The unguessable capability is a private, one-hour bearer link; sharing it grants access until expiry. Links and API responses use no-store and no-referrer. Never log query tokens in application logs. Consult hosting access-log retention before the study. The API uses no cookies or browser storage, and has no list/history endpoint. Completed reports remain valid for one hour after completion even if the UI refreshes.

The active browser advances bounded work units. Refresh/Stop attempts cancellation, while a 45-second server lease stops abandoned work at its next access; no new collection is scheduled by an abandoned client. Running network calls are bounded and may finish after a cancellation, but cannot publish a report over a stopped state. A stopped attempt has no report. Response revisions prevent duplicate advancement. Site collection is capped at 120 seconds and total work at 150 seconds. One public-site request lasts at most 12 seconds; optional PageSpeed lasts at most 20 seconds. No provider retry is performed.

Up to five HTML pages are sampled deterministically from navigation. No forms are submitted. No website JavaScript is executed. No ranking, traffic, conversion, index-coverage, backlink, AI-visibility or whole-site conclusions are generated. The right marketing panel remains fixture data and is not used as audit evidence.

## Production release and rollback

Only after staging acceptance: install the private service outside public_html; set the production entry point's path to it; deploy the **same build's** index.html, JavaScript, CSS and API entry point together under `/plus/`. Existing image/font assets need replacing only if their manifest hashes changed. Keep the old index/assets and a private pre-deployment backup for rollback. Reverting to the old site restores the historical simulated behavior, so do not use that rollback for study sessions expecting live audits. Do not mix a new frontend with a missing or old API.

Updating the report logo alone requires only private `report.php` and `assets/wsi.jpg`; previously generated reports do not change.

### HTTPS certificate verification

The collector uses the packaged Mozilla CA root bundle plus a verified Sectigo DV R36 intermediate to support websites that omit that intermediate from their TLS handshake. It continues to verify certificates and hostnames on every request and redirect. Certificate, connection, timeout, and response-size errors have distinct messages. See `server/assets/certs/README.txt` for provenance and update instructions.
