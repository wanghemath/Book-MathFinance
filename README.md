# Mathematical Finance

[![Quarto](https://img.shields.io/badge/Built%20with-Quarto-39729E.svg)](https://quarto.org/)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Book%20Website-blue)](https://wanghemath.github.io/Book-MathFinance/)
[![Google Colab](https://img.shields.io/badge/Labs-Open%20in%20Colab-orange)](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-01-foundations-returns-no-arbitrage.ipynb)
[![Python](https://img.shields.io/badge/Python-NumPy%20%7C%20pandas%20%7C%20SciPy%20%7C%20matplotlib-green)](https://www.python.org/)

This repository contains the source files for the Quarto book:

**Mathematical Finance: Pricing, Hedging, Stochastic Models, Portfolios, and Risk**

Book repository:

https://github.com/wanghemath/Book-MathFinance

Book website:

https://wanghemath.github.io/Book-MathFinance/

The book is designed for students in applied mathematics, statistics, operations research, data science, economics, and related quantitative fields. It emphasizes clean mathematical explanations together with computational experiments in Python.

## Main goal

The goal of this book is to help students understand mathematical finance as a unified modeling language.

A typical workflow is:

```text
financial question
    -> mathematical model
    -> computational implementation
    -> numerical experiment
    -> financial interpretation
```

The book connects theory and computation through self-contained Google Colab labs. Each lab includes the necessary background before programming so that students can use the notebooks for independent study.

## Topics covered

The book covers:

- asset prices, simple returns, log returns, and compounding;
- one-period and multi-period no-arbitrage pricing;
- binomial trees and risk-neutral valuation;
- Brownian motion and geometric Brownian motion;
- Black--Scholes pricing and Greeks;
- Delta hedging and hedging error;
- implied volatility and volatility smiles;
- Monte Carlo pricing and variance reduction;
- exotic options;
- finite-difference methods for the Black--Scholes PDE;
- Ito integrals and Ito formula;
- martingales, change of measure, and Girsanov simulation;
- bonds, duration, convexity, and yield curves;
- Vasicek, CIR, and HJM interest-rate models;
- mean-variance portfolio optimization;
- CAPM and factor models;
- Value at Risk, Expected Shortfall, and backtesting;
- Heston stochastic volatility;
- integrated pricing, hedging, calibration, and risk workflows.

## Audience

The primary audience is graduate students in applied mathematics, statistics, data science, operations research, financial engineering, and related fields.

The book is also suitable for advanced undergraduates who have taken probability, linear algebra, and calculus.

## Prerequisites

Recommended background:

- calculus;
- linear algebra;
- probability;
- basic statistics;
- elementary Python programming.

Helpful but not required:

- stochastic processes;
- differential equations;
- optimization;
- numerical methods;
- financial markets background.

## Computer labs

The computer labs are stored in the `labs/` folder and are designed to open directly in Google Colab.

Students should use the following workflow:

1. Click the Colab link.
2. Choose **File -> Save a copy in Drive**.
3. Read the mathematical background sections.
4. Run the notebook from top to bottom.
5. Modify parameters and study what changes.
6. Complete the exercises in new cells.

## Lab roadmap

| Lab | Topic | Notebook | Colab |
|---:|---|---|---|
| 1 | Prices, Returns, Compounding, and One-Period No-Arbitrage | [Open](labs/lab-01-foundations-returns-no-arbitrage.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-01-foundations-returns-no-arbitrage.ipynb) |
| 2 | Multi-Period Binomial Trees and Risk-Neutral Pricing | [Open](labs/lab-02-binomial-trees-risk-neutral-pricing.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-02-binomial-trees-risk-neutral-pricing.ipynb) |
| 3 | Brownian Motion, Geometric Brownian Motion, and Monte Carlo Pricing | [Open](labs/lab-03-brownian-motion-geometric-brownian-motion-monte-carlo.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-03-brownian-motion-geometric-brownian-motion-monte-carlo.ipynb) |
| 4 | Black--Scholes Formula, Greeks, and Delta Hedging | [Open](labs/lab-04-black-scholes-formula-greeks-delta-hedging.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-04-black-scholes-formula-greeks-delta-hedging.ipynb) |
| 5 | Implied Volatility and the Volatility Smile | [Open](labs/lab-05-implied-volatility-volatility-smile.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-05-implied-volatility-volatility-smile.ipynb) |
| 6 | Monte Carlo Variance Reduction | [Open](labs/lab-06-monte-carlo-variance-reduction.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-06-monte-carlo-variance-reduction.ipynb) |
| 7 | Exotic Options: Asian, Barrier, and Lookback Options | [Open](labs/lab-07-exotic-options-asian-barrier-lookback.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-07-exotic-options-asian-barrier-lookback.ipynb) |
| 8 | Finite Difference Methods for the Black--Scholes PDE | [Open](labs/lab-08-finite-difference-black-scholes-pde.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-08-finite-difference-black-scholes-pde.ipynb) |
| 9 | Stochastic Calculus by Simulation: Ito Integrals and Ito Formula | [Open](labs/lab-09-stochastic-calculus-ito-integral-ito-formula.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-09-stochastic-calculus-ito-integral-ito-formula.ipynb) |
| 10 | Martingales, Change of Measure, and Girsanov Simulation | [Open](labs/lab-10-martingales-change-of-measure-girsanov.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-10-martingales-change-of-measure-girsanov.ipynb) |
| 11 | Interest Rates, Bonds, Duration, Convexity, and Yield Curves | [Open](labs/lab-11-interest-rates-bonds-duration-convexity.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-11-interest-rates-bonds-duration-convexity.ipynb) |
| 12 | Short-Rate Models: Vasicek and CIR | [Open](labs/lab-12-short-rate-models-vasicek-cir.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-12-short-rate-models-vasicek-cir.ipynb) |
| 13 | HJM and Yield-Curve Simulation | [Open](labs/lab-13-hjm-yield-curve-simulation.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-13-hjm-yield-curve-simulation.ipynb) |
| 14 | Portfolio Optimization: Mean-Variance Theory and Constraints | [Open](labs/lab-14-portfolio-optimization-mean-variance-constraints.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-14-portfolio-optimization-mean-variance-constraints.ipynb) |
| 15 | CAPM, Factor Models, and Risk Decomposition | [Open](labs/lab-15-capm-factor-models-risk-decomposition.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-15-capm-factor-models-risk-decomposition.ipynb) |
| 16 | Value at Risk, Expected Shortfall, and Risk Backtesting | [Open](labs/lab-16-value-at-risk-expected-shortfall-backtesting.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-16-value-at-risk-expected-shortfall-backtesting.ipynb) |
| 17 | Stochastic Volatility: The Heston Model | [Open](labs/lab-17-stochastic-volatility-heston-model.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-17-stochastic-volatility-heston-model.ipynb) |
| 18 | Integrated Pricing, Hedging, Calibration, and Risk | [Open](labs/lab-18-integrated-pricing-hedging-calibration-risk.ipynb) | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathFinance/blob/main/labs/lab-18-integrated-pricing-hedging-calibration-risk.ipynb) |

## Suggested module structure

### Part I: Returns and no-arbitrage

- Lab 1: prices, returns, compounding, and one-period no-arbitrage
- Lab 2: multi-period binomial trees and risk-neutral pricing

### Part II: Option pricing and simulation

- Lab 3: Brownian motion, GBM, and Monte Carlo pricing
- Lab 4: Black--Scholes formula, Greeks, and Delta hedging
- Lab 5: implied volatility and the volatility smile
- Lab 6: Monte Carlo variance reduction
- Lab 7: exotic options

### Part III: PDE and stochastic calculus

- Lab 8: finite-difference methods for the Black--Scholes PDE
- Lab 9: stochastic calculus by simulation
- Lab 10: martingales, change of measure, and Girsanov simulation

### Part IV: Fixed income

- Lab 11: interest rates, bonds, duration, convexity, and yield curves
- Lab 12: short-rate models: Vasicek and CIR
- Lab 13: HJM and yield-curve simulation

### Part V: Portfolios and risk

- Lab 14: portfolio optimization
- Lab 15: CAPM, factor models, and risk decomposition
- Lab 16: Value at Risk, Expected Shortfall, and risk backtesting

### Part VI: Advanced modeling and capstone

- Lab 17: stochastic volatility and the Heston model
- Lab 18: integrated pricing, hedging, calibration, and risk

## Suggested 14-week course schedule

| Week | Topics | Suggested labs |
|---:|---|---|
| 1 | Returns, compounding, one-period no-arbitrage | Lab 1 |
| 2 | Binomial trees and risk-neutral pricing | Lab 2 |
| 3 | Brownian motion, GBM, Monte Carlo pricing | Lab 3 |
| 4 | Black--Scholes formula, Greeks, Delta hedging | Lab 4 |
| 5 | Implied volatility and variance reduction | Labs 5--6 |
| 6 | Exotic options and path dependence | Lab 7 |
| 7 | Black--Scholes PDE and finite differences | Lab 8 |
| 8 | Ito integrals and Ito formula | Lab 9 |
| 9 | Martingales, change of measure, Girsanov theorem | Lab 10 |
| 10 | Bonds, duration, convexity, yield curves | Lab 11 |
| 11 | Short-rate models: Vasicek and CIR | Lab 12 |
| 12 | HJM and yield-curve simulation | Lab 13 |
| 13 | Portfolio optimization, CAPM, factor models | Labs 14--15 |
| 14 | VaR, ES, Heston, and integrated capstone | Labs 16--18 |

## Repository structure

A recommended structure is:

```text
Book-MathFinance/
├── _quarto.yml
├── index.qmd
├── introduction.qmd
├── roadmap.qmd
├── labs-summary.qmd
├── python-reference.qmd
├── references.qmd
├── references.bib
├── README.md
├── chapters/
│   ├── chapter-01-returns-no-arbitrage.qmd
│   ├── chapter-02-binomial-pricing.qmd
│   └── ...
├── labs/
│   ├── lab-01-foundations-returns-no-arbitrage.ipynb
│   ├── lab-02-binomial-trees-risk-neutral-pricing.ipynb
│   └── ...
├── assets/
│   ├── css/
│   ├── js/
│   └── figures/
└── docs/
```

## Building the Quarto book locally

Install Quarto from:

https://quarto.org/

Then render the book:

```bash
quarto render
```

To preview the book locally:

```bash
quarto preview
```

If the book is configured to publish to GitHub Pages, the rendered site can be deployed from the `_site/`, `_book/`, or `docs/` folder depending on the Quarto configuration.

## Python environment

The labs are designed for Google Colab and use standard packages:

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from scipy.stats import norm
from scipy.optimize import minimize, brentq
```

Most labs use synthetic data so that students can run them without downloading external market data.

## Learning outcomes

After completing the book and labs, students should be able to:

- compute and interpret returns, log returns, and compounded growth;
- explain no-arbitrage pricing in one-period and multi-period models;
- price European options using binomial trees, Black--Scholes, Monte Carlo, and finite differences;
- compute and interpret Greeks;
- simulate Brownian motion, GBM, short-rate models, and stochastic volatility models;
- understand Ito's formula and its role in mathematical finance;
- use risk-neutral pricing and change of measure computationally;
- model bonds and yield curves;
- solve portfolio optimization problems;
- estimate factor exposures and decompose portfolio risk;
- compute and backtest VaR and Expected Shortfall;
- calibrate simple option-pricing models and interpret implied-volatility smiles;
- connect pricing, hedging, calibration, and risk in an integrated workflow.

## Suggested final projects

Possible final projects include:

- compare binomial, Monte Carlo, and finite-difference prices for a European option;
- study Delta hedging error under volatility misspecification;
- calibrate an implied-volatility smile to synthetic or real option quotes;
- price Asian, barrier, and lookback options using Monte Carlo;
- compare Vasicek and CIR yield curves;
- simulate HJM forward curves and study yield-curve risk;
- construct and analyze a mean-variance portfolio;
- estimate CAPM and multi-factor models;
- backtest VaR and Expected Shortfall models;
- simulate the Heston model and explain volatility skew.

## License

This teaching repository is intended for educational use. Add a license file such as `LICENSE` if you plan to distribute, adapt, or invite contributions.

## Author

He Wang, Ph.D.  
Department of Mathematics  
College of Science  
Northeastern University
