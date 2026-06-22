# Mathematical Finance

**Probability, Stochastic Calculus, Derivatives, and Risk**

This is a Quarto book package for a graduate-level mathematical finance text designed for MA Applied Mathematics and MS Statistics students.

## Goals

The book emphasizes clean mathematical explanation of mathematical finance:

- no-arbitrage pricing;
- replication and state prices;
- martingales and equivalent martingale measures;
- Brownian motion and stochastic calculus;
- Black--Scholes theory;
- interest-rate models;
- stochastic volatility and jumps;
- portfolio theory and risk measures;
- calibration and financial AI.

## Build

From the project root, run:

```bash
quarto render
```

For a live preview, run:

```bash
quarto preview
```

## Structure

```text
├── _quarto.yml
├── index.qmd
├── introduction.qmd
├── roadmap.qmd
├── chapters/
├── labs/
├── interactive/
├── assets/
├── references.bib
└── README.md
```

## Suggested Next Step

Start expanding `chapters/chapter-01-what-is-mathematical-finance.qmd` into full lecture notes with definitions, examples, theorem statements, exercises, and a small Plotly interactive example.
