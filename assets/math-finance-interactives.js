// Mathematical Finance interactive helpers.
// Plotly is loaded locally from assets/plotly.min.js.

function mfCompoundDemo(containerId) {
  const el = document.getElementById(containerId);
  if (!el || typeof Plotly === 'undefined') return;

  const years = Array.from({length: 31}, (_, i) => i);
  const rates = [0.02, 0.05, 0.08];
  const traces = rates.map(r => ({
    x: years,
    y: years.map(t => Math.pow(1 + r, t)),
    mode: 'lines',
    name: `r = ${(100*r).toFixed(0)}%`
  }));

  Plotly.newPlot(el, traces, {
    title: 'Growth of $1 Under Annual Compounding',
    xaxis: {title: 'Years'},
    yaxis: {title: 'Future value'},
    margin: {l: 55, r: 20, t: 50, b: 50}
  }, {responsive: true});
}

function mfBrownianDemo(containerId) {
  const el = document.getElementById(containerId);
  if (!el || typeof Plotly === 'undefined') return;

  const n = 250;
  const dt = 1 / n;
  const x = Array.from({length: n + 1}, (_, i) => i * dt);
  const traces = [];
  for (let k = 0; k < 5; k++) {
    let w = 0;
    const y = [0];
    for (let i = 1; i <= n; i++) {
      const z = Math.sqrt(-2 * Math.log(Math.random())) * Math.cos(2 * Math.PI * Math.random());
      w += Math.sqrt(dt) * z;
      y.push(w);
    }
    traces.push({x, y, mode: 'lines', name: `path ${k + 1}`});
  }

  Plotly.newPlot(el, traces, {
    title: 'Sample Brownian Motion Paths',
    xaxis: {title: 'time'},
    yaxis: {title: 'W(t)'},
    margin: {l: 55, r: 20, t: 50, b: 50}
  }, {responsive: true});
}

function mfRunSharedDemos() {
  mfCompoundDemo('mf-compound-demo');
  mfBrownianDemo('mf-brownian-demo');
}

function mfWaitForPlotlyAndRun(callback) {
  if (window.mfPlotlyReady) {
    window.mfPlotlyReady(callback);
    return;
  }

  function start() {
    let tries = 0;
    function check() {
      if (typeof Plotly !== 'undefined') {
        callback();
      } else if (tries < 80) {
        tries += 1;
        setTimeout(check, 100);
      } else {
        document.querySelectorAll('.plotly-demo').forEach(el => {
          if (!el.innerHTML.trim()) {
            el.innerHTML = '<div class="mf-output">Local Plotly did not load. Confirm assets/plotly.min.js is present.</div>';
          }
        });
      }
    }
    check();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once: true});
  } else {
    start();
  }
}

mfWaitForPlotlyAndRun(mfRunSharedDemos);
