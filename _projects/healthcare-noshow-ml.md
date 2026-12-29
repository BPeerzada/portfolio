---
title: "Cut the modeled cost of missed appointments by 54%"
description: "Cost-sensitive machine learning benchmark (USF team of four) across nine models on a 22-clinic dataset, catching 60% of no-shows within 300 daily calls."
date: "2026-12-10"
tags: ["Python", "Scikit-learn", "XGBoost"]
---

## The Problem
Missed clinic appointments carry lopsided costs: an outreach confirmation call is inexpensive compared to an empty clinical slot (a 7:1 cost ratio in the case, $15 against $105). Staff can also only make 300 reminder calls per day. A model tuned for raw accuracy ignores both the cost asymmetry and the daily call ceiling.

## What I Did
Working in a four-person USF team on a 22-clinic appointment dataset:

- Fixed five upstream data defects and removed 28 duplicate training rows (3,030 to 3,002 training records) so duplicates could not distort evaluation.
- Benchmarked nine classification models in Python (`Scikit-learn` and `XGBoost`).
- Ranked patients by predicted no-show risk and calibrated outreach selection to fit inside the 300-call daily limit under the 7:1 cost ratio.

## The Result
- Lowered modeled cost per 1,000 appointments from **$28,381** (no reminder calls) to **$12,995** (**54% lower**).
- Caught **60%** of no-shows inside the 300-call daily cap.
- Reached **0.81 test ROC AUC** (exact notebook value: 0.8099), the best of nine models tested.

## How It Was Checked
Ran a protected-attribute ablation check by removing age and insurance variables to limit sensitive data reliance. The prioritized daily outreach list stayed roughly 99% identical, confirming that scheduling history, lead time, and clinic workflow features drove the predictions.

## Tools and Limits
Built with Python, Scikit-learn, and XGBoost. All savings are modeled estimates from a university class case study on historical clinic records rather than a live hospital rollout.
