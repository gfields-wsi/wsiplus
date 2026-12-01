# Laptop visible-bottom alignment regression — November 30, 2026

Independent final result: **8/8 viewport/engine cases passed**. The latest correction uses the visible Settings SVG bounds, replacing the previous button-container reference.

| Viewport | Engine | Settings SVG / composer / revenue bottom inset | Settings button inset |
|---|---|---|---|
| 1512×860 | Chromium, WebKit | 31.5px / 31.5px / 31.5px | 22px unchanged |
| 1512×898 | Chromium | 31.5px / 31.5px / 31.5px | 22px unchanged |
| 1512×898 | WebKit | 31.516px / 31.516px / 31.516px | 22.016px unchanged |
| 1440×800 | Chromium, WebKit | 31.5px / 31.5px / 31.5px | 22px unchanged |
| 1920×1080 | Chromium, WebKit | 62.5px / 62px / 54px | 54px (reference unchanged) |

The laptop composer and revenue-section bounds now match the Settings SVG bottom exactly. Left navigation layout remains unchanged. Default revenue is fully visible; expanded ten-row products and revenue remain reachable through performance-pane scrolling. No document overflow occurred. Side insets remain balanced at 24px on laptops and 40px at the reference size.

The updated Chromium 1512×860 screenshot was inspected directly. Measurements refer to the SVG, composer border, and revenue-section DOM bounds, rather than the Settings button container. Internal purchase-table horizontal scrolling remains intentional at narrower widths.

Evidence: [geometry JSON](laptop-performance-results.json), [Chromium laptop](laptop-performance-chromium-1512x860.png), [WebKit laptop](laptop-performance-webkit-1512x860.png). Reproducible test: `tests/laptop-performance-check.mjs`. Eight screenshots use `laptop-performance-{engine}-{width}x{height}.png`.
