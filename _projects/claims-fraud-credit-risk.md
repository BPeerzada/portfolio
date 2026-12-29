---
title: "Insurance fraud triage, credit risk, and venture screening"
description: "Three quantitative risk projects: XGBoost fraud triage catching 506 of 699 fraud cases, cost-sensitive loan thresholding, and a 27,000+ startup SQL screen."
date: "2026-12-01"
tags: ["Python", "XGBoost", "SQL"]
---

## The Problem
Fraud investigation teams and credit underwriters face lopsided error costs. Missing a fraudulent claim or bad loan costs far more than reviewing a legitimate one, so default 0.50 cutoffs misallocate review capacity.

## What I Did
Completed across USF machine learning coursework and a Global Career Accelerator SQL project:

- **Insurance Fraud Triage (Python, XGBoost):** Modeled 10,000 property and casualty claim referrals (35.0% historical fraud rate), benchmarking Decision Tree (79.8%), AdaBoost (82.8%), Random Forest (83.7%), and tuned XGBoost (85.1% cross-validation accuracy).
- **Credit Risk Thresholding (Python, Scikit-learn):** Modeled 2,000 personal loans (26.9% default rate) under a 5:1 default cost ratio ($3K false positive vs. $15K false negative), shifting the cutoff to p = 0.29.
- **Cleantech Venture Risk (PostgreSQL):** Screened 27,000+ startup funding records using structured `WHERE`, `AND/OR`, and `ILIKE` queries to separate capital size from failure rate.

## The Result
- On the untouched **2,000-claim test set**, tuned XGBoost caught **506 of 699** fraud cases (84.6% accuracy, 81.5% precision, 72.4% recall, F1 0.767) while limiting false referrals to 115 of 1,301 legitimate claims.
- On the credit loan test set, lowering the threshold cut missed defaults from **29 down to 8**, reducing modeled test error cost from $699K to $693K.
- In the Crunchbase SQL screen, cleantech startups showed a **7.01% closure rate** across 898 firms, lower than the 7.9% dataset baseline.

## How It Was Checked
Evaluated fraud and credit models on untouched holdout test sets rather than training splits, and verified SQL counts across full table filters.

## Tools and Limits
Built with Python, XGBoost, Scikit-learn, and PostgreSQL on course and portfolio datasets rather than live insurer or lender books.
