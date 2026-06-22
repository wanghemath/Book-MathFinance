# Local Plotly Fix Report

The interactive examples were showing the fallback message because the online Plotly CDN script did not load.

Fixes applied:

- Added `assets/plotly.min.js` as a local Plotly bundle.
- Added `assets/plotly.min.js` to `project.resources` in `_quarto.yml` so Quarto copies it into the rendered site.
- Replaced the CDN script tag with a local loader that tries multiple relative paths:
  - `assets/plotly.min.js`
  - `../assets/plotly.min.js`
  - `../../assets/plotly.min.js`
  - `../../../assets/plotly.min.js`
- Kept the `window.mfPlotlyReady(...)` helper so chapter demos wait until Plotly is actually available.
- Updated the standalone demo under `interactive/` to use local Plotly.

Local bundle size: 4,838,938 bytes.

After rendering, check that the output folder contains:

```text
_book/assets/plotly.min.js
```

Then run:

```bash
quarto render
quarto preview
```
