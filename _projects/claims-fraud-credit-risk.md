---
title: "Claims Fraud Triage, Credit Risk & Venture Screening"
description: "Three quantitative risk projects spanning P&C insurance fraud XGBoost triage (10,000 claims), cost-sensitive loan thresholding (2,000 loans), and Crunchbase venture screening (27,000+ startups)."
date: "2026-12-01"
tags: ["Python", "XGBoost", "SQL", "Risk Analytics"]
---

## 1. P&C Insurance Claims Fraud Triage (USF ISM 4543)
- Modeled **10,000 P&C claim referrals** (`35.0%` historical fraud rate) in Python.
- Benchmarked Decision Tree (**79.8%**), AdaBoost (**82.8%**), Random Forest (**83.7%**), and tuned **XGBoost (85.1% CV accuracy)**.
- On the untouched **2,000-claim test set**, tuned XGBoost achieved **84.6% accuracy, 81.5% precision, and 72.4% recall (F1 0.767)**, flagging **506 of 699** fraudulent claims while limiting false SIU referrals to **115 of 1,301** legitimate claims.

## 2. Credit Risk Loan Approval Thresholding (USF ISM 4543)
- Evaluated **2,000 personal loan applications** (`26.9%` default rate) under **5:1 asymmetric error costs** (**$3K** false positive opportunity cost vs. **$15K** false negative default loss).
- Shifted the decision cutoff from 0.50 down to **`p = 0.29`**, cutting test false negatives from **29 down to 8** and reducing total test error cost from **$699K to $693K**.

## 3. Crunchbase Cleantech Venture Risk Screening (GCA SQL)
- Screened **27,000+ startup funding records** in PostgreSQL using structured `WHERE`, `AND/OR`, and `ILIKE` filters.
- Separated capital intensity (such as Clearwire at **$5.7B**) from closure risk, proving that cleantech startups had a **7.01% closure rate across 898 firms**, lower than the **7.9% dataset baseline**.
