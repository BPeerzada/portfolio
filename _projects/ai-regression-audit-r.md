---
title: "Caught 11 wrong claims in an AI-written sales report"
description: "Solo forensic regression audit in R that exposed two severe data errors and lifted explained variance from R-squared 0.009 to 0.64."
date: "2026-11-12"
tags: ["R", "RStudio", "Statistics"]
---

## The Problem
An AI tool produced a fluent sales regression report that looked trustworthy on the surface, yet its conclusions contradicted basic data checks. The task was to reproduce the analysis independently in R and verify every quantitative claim against the raw records.

## What I Did
Working solo in RStudio across 700 raw sales representative records (685 working records after cleaning):

- Audited all **15 statistical claims** in the AI report one by one against recreated regressions.
- Ran Variance Inflation Factor (VIF), Breusch-Pagan heteroscedasticity tests, and Cook's distance influence checks to isolate why the original model failed.
- Found two data-entry errors the AI missed: an impossible **70-year tenure** outlier and a **$660K** sales figure entered as **$660M**.

## The Result
- Proved **11 of 15 claims were wrong** (only 4 held up against the data).
- Fixing the two verified anomalies restored regression fit from **R-squared = 0.009** (p = 0.622) to **R-squared = 0.6415** (p < 2.2e-16).
- Dropped residual standard error from **$25,210k** to **$75.05k**.

## How It Was Checked
Re-ran influence, collinearity, and residual diagnostics after correcting the two anomalous rows to verify no single observation dominated the slope estimates.

## Tools and Limits
Completed solo in R and RStudio for a USF statistical modeling course using a class dataset.
