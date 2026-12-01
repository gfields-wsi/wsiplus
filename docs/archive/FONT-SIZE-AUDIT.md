# Font-size audit — WSI+

Date: 27 November 2026. Read-only audit: no application styles or behavior changed.

## Outcome

The main inconsistencies are oversized navigation/composer text and undersized performance data. Chat messages already use a suitable 16px. A compact hierarchy of 12px captions, 14px controls, 16px reading text, 18px card headings, 20px modal headings and 24px headline metrics would be more coherent.

## Evidence and comparison limits

Measured computed browser styles in the production preview at 1920×1080, 1792×1105, 1440×900, 390×844 and 390×600, at the browser's default zoom. Collected 4,125 repeated element/state observations, not 4,125 distinct components. States: welcome, customer options, Support, Billing, Settings, profile flyout, user/assistant text, running audit, completed report, Profile, WSI Directory and Switch Accounts. Snapshot data: [qa/font-audit.json](../../qa/font-audit.json). Screenshots: `qa/font-audit-WIDTHxHEIGHT.png`. Source CSS also reviewed for toast, share-link and report-error styles.

Not a live DOM audit of the user's ChatGPT/Codex client. Official OpenAI sources establish an analogous scale, not a component-by-component specification for every version/platform:

- [OpenAI Apps SDK UI typography](https://github.com/openai/apps-sdk-ui/blob/main/src/Typography.mdx): text-md 16/24px, text-sm 14/20px, text-xs 12/18px; heading-sm 18/26px, heading-md 20/26px, heading-lg 24/28px. These are SDK tokens, not proof that each ChatGPT screen uses them.
- [OpenAI menu tokens](https://github.com/openai/apps-sdk-ui/blob/main/src/styles/variables-components.css): menus reference text-sm.
- [Current Codex/ChatGPT settings reference](https://learn.chatgpt.com/docs/reference/settings#appearance): the illustrated Codex UI base setting is 14px and is adjustable. This corrects the earlier implication that 16px is a universal Codex default.
- [OpenAI UI guidance](https://developers.openai.com/plugins/concepts/ui-guidelines#typography): keep size variation limited and favor body/body-small. Its requirement to inherit platform fonts applies to embedded ChatGPT apps; this standalone WSI prototype retains the user's specified Outfit.

All measured application text resolves to Outfit, sans-serif. Emoji use the platform's emoji rendering; text within image assets/PDFs is outside this audit.

## Inventory and proposed updates

Sizes are CSS px. “Wide” = 1792/1920; “mid” = 1440; “mobile” = both 390 viewports. Proposals are design judgments using the references above, rather than asserted ChatGPT defaults.

| Component | Current wide / mid / mobile | Proposed | Assessment |
|---|---|---|---|
| Main left navigation | 22 / 15 / 16 | 14 throughout | High: oversized and changes sharply at 1700px. Keep requested Outfit Light 300. Preserve touch target size. |
| Support/Billing/Settings | 22 / 17 / 17 | 14 throughout | High: same role should match main navigation. |
| Customer selection and all six option labels | 14 / 14 / 14 | Keep 14 | Appropriate control scale. |
| Suggestion labels | 16 / 13 / 14 | 14 throughout | Normalize, without shrinking targets/cards. |
| Chat composer text and placeholder | 24 / 20 / 20 | 16 throughout, 24px line-height | High: should align with conversation reading size. |
| User message body | 16 / 16 / 16 | Keep 16 | Current line-height 25.6px is comfortable. |
| Assistant message body | 16 / 16 / 16 | Keep 16 | Same reading scale as user text. |
| You/WSI+ author labels | 11 / 11 / 11 | 12, 18px line-height | Increase supporting labels slightly. |
| WSI+ mascot-card name | 20 / 20 / 20 | Keep 20 | Deliberate brand/identity hierarchy from supplied design. |
| Mascot-card ready/working status | 14 / 14 / 14 | Keep 14 | Appropriate; test full emoji working string for fit. |
| Audit progress heading, including stopped state | 20 / 20 / 18 | 18 throughout | Compact card heading; avoid responsive type jumps. |
| Progress-card domain | 14 / 14 / 14 | Keep 14 | Appropriate supporting text. |
| Audit step counter and percentage | 13 / 13 / 13 | 14 | Normalize to body-small. |
| Seven audit-stage labels | 15 / 15 / 14 | 14 throughout | Consistent with compact tool-card body. |
| Completed-report title | 22 / 20 / 18 | 18 throughout | Same heading role as audit progress; currently grows without semantic reason. |
| Completed-report domain | 14 / 14 / 13 | 14 throughout | Avoid mobile-only shrink. |
| Top Purchases/Sales Performance headings | 15 / 16 / 18 | 16 throughout, medium weight | Panel section headings. |
| Purchase-table column headings | 12 / 11 / 12 | 14 | Important labels; avoid shrinking at narrower breakpoints. |
| Purchase-table product names and values | 12 / 12 / 12 | 14 | Important operational data. Requires column/layout reflow or internal horizontal scrolling if necessary. |
| Web Traffic/Top Visiting Agents/Monthly Revenue titles | 10.25 / 12 / 12 | 14 | High: essential titles are unusually small, especially on wide screens. |
| Traffic weekday labels | 11 / 11 / 11 | 12 | Caption scale. |
| Visiting-agent names | 7.2 / 11 / 11 | 12 minimum | Highest: essential labels become least readable on the widest screens. |
| Visiting-agent counts | 11 / 14 / 14 | 16 throughout | Principal values should be easier to scan than captions. |
| Monthly revenue amount | 27 / 23 / 22 | 24 throughout | Optional normalization; keep metric prominence. No direct harness equivalent. |
| Revenue percentage change | 12 / 11 / 11 | 12 throughout | Supporting metric. |
| Flyout account name | 18 / 18 / 18 | Keep 18 | Appropriate identity emphasis. |
| Flyout email | 14 / 14 / 14 | Keep 14 | Appropriate supporting/control text. |
| Flyout Profile/Directory/Switch/Sign Out | 16 / 16 / 16 | 14 | Align with published SDK menu text-sm. |
| Dialog headings | 23 / 23 / 23 | 20 | Normalize modal hierarchy. |
| Support/Billing/account explanatory paragraphs | 15 / 15 / 15 | 14 | Interface copy; conversation remains 16. |
| Billing plan name | 24 / 24 / 24 | Keep 24 | Deliberate prominent plan title; optional 20 if less prominence wanted. |
| Billing sample-plan badge | 10 / 10 / 10 | 12 | Caption scale. |
| Billing subscription row and price | 14 / 14 / 14 | Keep 14 | Appropriate. |
| Billing explanatory footnote | 13 / 13 / 13 | 12 | Normalize nonessential caption. |
| Settings row label | 16 / 16 / 16 | 14 | Consistent with other controls. |
| Settings helper text | 12 / 12 / 12 | Keep 12 | Appropriate caption. |
| Reset/Continue account dialog buttons | 16 / 16 / 16 | 14 | Consistent control text; keep hit areas. |
| Profile/Directory/Switch dialog account name | 22 / 22 / 22 | 18 | Match flyout identity hierarchy. |
| Account dialog email | 16 / 16 / 16 | 14 | Match flyout email. |
| Share-link input (source reviewed) | Inherits 16 | Keep 16 | Reading/editable field. |
| Report-download error paragraph (source reviewed) | 15 | 14 | Same as other dialog prose. |
| Toast feedback (source reviewed) | 14 | Keep 14 | Appropriate. |
| Mobile WSI+ wordmark | — / — / 21 | Keep | Branding, not a navigation/body token. |
| Plus next to left WSI image | 37 | Keep | Part of the brand lockup; not oversized body text. |
| Logo lettering, avatar artwork, external PDF | Raster/external | Excluded | Not controlled by CSS font size. |
| Icon-only controls and native hover titles | No app text size / browser-managed | No font-size update | Icon geometry is a separate audit; native tooltip fonts are browser-owned. |

## Priorities and implementation implications

1. Enlarge performance labels/data, particularly 7.2px visiting-agent names and 10.25px card titles. Reflow the cards/table instead of fitting larger content by reducing type again.
2. Set composer to 16px and navigation to 14px; keep conversational body at 16px.
3. Normalize captions to 12px, menu/control text to 14px, card headings to 18px and dialog headings to 20px.
4. Replace accumulated breakpoint overrides with named typography tokens. Width should alter wrapping/layout before altering the same role's type size.
5. Keep Outfit, the requested left-nav Light weight, brand lockups and the bear/status dimensions. These recommendations intentionally change some original screenshot proportions in favor of the requested harness analogy; they have not been implemented.

## Validation required after approval

Verify computed roles at 1920, 1792, 1440, 1024, 768 and 390 widths, short mobile height, and 200% browser zoom. Exercise all six customer domains, longest nav/suggestion labels, menu and dialogs; audit running/stopped/completed states; user/assistant multiline text; complete working-status string. Check no clipped labels, overlapping metrics, inaccessible controls or unintended horizontal page scrolling. Reflow dense analytics/table areas instead of introducing smaller font overrides. Confirm Outfit Light 300 remains on left navigation and body 400 remains on chat text.

## Limitations

This is a font-size/style audit, not a comprehensive accessibility or exact live-harness comparison. No complete public per-component harness spec was found. 1024px runtime sampling exposed an unavailable profile control in that layout, so the full state sweep was completed at the five sizes listed above; 1024px layout behavior should be reviewed during responsive validation. Exceptional error/share/toast sizes were source-reviewed, not all runtime-triggered. A font size alone is not a pass/fail accessibility criterion.

## Approved implementation update

Applied the recommended changes in `src/typography.css`, with the user-approved exceptions: visiting-agent names/counts and purchase-table headings/data retain their original sizes at every measured breakpoint. Before/after computed-style comparison across the five sampled viewport configurations found no differences in 2,236 repeated observations of those exceptions. Outfit Light 300 remains on navigation; chat body remains 16px. The original inventory is retained in `qa/font-audit.json`; updated observations are in `qa/font-audit-updated.json`. Production build and all 20 logic tests pass.
