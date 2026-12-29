---
title: "Healthcare Appointment No-Show Modeling (0.8099 ROC AUC)"
description: "Cost-sensitive machine learning benchmark (4-person USF team) across 9 models on a 22-clinic dataset under 7:1 asymmetric costs, prioritizing 300 daily outreach calls with verified fairness stability."
date: "2026-12-10"
tags: ["Python", "Scikit-Learn", "XGBoost", "Machine Learning"]
---

## Problem & Framing
Completed as a University of South Florida (USF) machine learning final project (**4-person team**) using a 22-clinic appointment dataset. Missed appointments create asymmetric operational costs: an outreach confirmation call costs roughly **$15**, while an unfilled no-show costs roughly **$105** (a **7:1** cost ratio). Optimizing raw classification accuracy underperforms because it ignores this cost ratio and daily call-center capacity constraints.

## Data Hygiene & Modeling
- Resolved **5 upstream data quality defects** and removed **28 duplicate training rows** (**3,030 to 3,002** training records) to prevent leakage and clean the modeling pipeline.
- Benchmarked **9 classification models** in Python (`Scikit-learn` and `XGBoost`), selecting the top model at **0.8099 held-out test ROC AUC**.
- Calibrated decision thresholds to match both the 7:1 cost asymmetry and a fixed operational ceiling of **300 daily outreach calls**.

## Fairness & Governance Validation
- Ran a protected-attribute ablation check comparing prioritized call lists with and without demographic features.
- Verified **~99% overlap** in the daily 300-call outreach list, demonstrating that scheduling history, lead time, and clinic workflow signals drive risk predictions without relying on sensitive attributes.
