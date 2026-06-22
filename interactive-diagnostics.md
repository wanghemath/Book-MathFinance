# Interactive Example Diagnostics

Checked and patched the Plotly.js interactive examples in the completed chapters.

## Main fixes

- Replaced the fragile chapter-page reference to `assets/math-finance-interactives.js` with inline shared JavaScript in `_quarto.yml`, so pages under `chapters/` do not look for `chapters/assets/...` by mistake.
- Added a global `window.mfPlotlyReady(...)` helper that waits for both the DOM and Plotly.js before running interactive examples.
- Updated Chapter 1--8 inline demos to use the readiness helper instead of running once immediately or only at a possibly missed `DOMContentLoaded` event.
- Added a visible fallback message if Plotly.js fails to load from the CDN.

## Plotly containers found

| Chapter file | Count | Plotly container ids |
|---|---:|---|
| `chapter-01-what-is-mathematical-finance.qmd` | 2 | `ch01-binomial-plot, ch01-vector-plot` |
| `chapter-02-discounting-and-compounding.qmd` | 3 | `mf2-compounding-plot, mf2-pv-surface, mf2-bond-plot` |
| `chapter-03-one-period-asset-pricing.qmd` | 2 | `ch03-binomial-plot, ch03-stateprice-plot` |
| `chapter-04-binomial-models.qmd` | 2 | `ch04-binomial-plot, ch04-conv-plot` |
| `chapter-05-discrete-martingales.qmd` | 2 | `ch5-martingale-drift, ch5-stopping-demo` |
| `chapter-06-fundamental-theorem-discrete.qmd` | 2 | `ch6-q-demo, ch6-incomplete-demo` |
| `chapter-07-random-variables-and-returns.qmd` | 2 | `mf-ch07-return-plot, mf-ch07-lognormal-plot` |
| `chapter-08-conditional-expectation.qmd` | 2 | `mf-ch08-info-plot, mf-ch08-tree-plot` |

## Validation performed

- JavaScript syntax check for every inline `<script>` block in Chapters 1--8 using `node --check`.
- Runtime smoke test with a mocked DOM and mocked Plotly object to catch missing element IDs and obvious JavaScript errors.
- ZIP integrity check after packaging.