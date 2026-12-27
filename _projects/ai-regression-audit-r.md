---
title: "AI Statistical Report Audit in R (R^2 0.009 to 0.6415)"
description: "Forensic statistical audit of 15 AI-generated sales regression claims in RStudio, exposing two severe data anomalies that had collapsed model fit."
date: "2026-11-12"
tags: ["R", "Statistics", "AI Governance"]
---

## Context
Completed for USF `ISM 4542` (Module 6). Generative AI tools can produce polished statistical narratives that look rigorous on the surface while missing foundational data errors. In this audit, I independently reproduced and stress-tested an AI-generated sales representative regression report in RStudio.

## Forensic Audit Results
- Audited **15 distinct statistical claims** from the AI report: only **4 were valid** and **11 were invalid** once tested against the underlying data (**700** raw records cleaned to **685** working records).
- Used Variance Inflation Factor (VIF), Breusch-Pagan heteroscedasticity tests, and Cook's distance influence diagnostics to isolate two critical data anomalies missed by the AI output:
  1. An impossible **70-year tenure** outlier record.
  2. A **$660K** sales figure mis-entered as **$660M** (a 1,000x unit-entry error).

## Impact of Rigorous Diagnostics
- Correcting those verified anomalies restored regression fit from **`R^2 = 0.009` (`p = 0.622`)** to **`R^2 = 0.6415` (`p < 2.2e-16`)**.
- Residual standard error dropped from **$25,210k** down to **$75.05k**, turning an unusable model into an interpretable, statistically sound baseline.
