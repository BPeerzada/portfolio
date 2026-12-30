---
title: "Insurance fraud, loan risk and startup closures"
description: "Three smaller projects about risk. One flags insurance fraud, one sets a cutoff for loans, and one uses SQL to compare how often startups close."
date: "2026-12-01"
tags: ["Python", "XGBoost", "SQL"]
---

Two of these came from my USF machine learning class. The third was a Global Career Accelerator SQL project.

## Insurance fraud (Python, XGBoost)
In this class case, 35.0% of 10,000 property and casualty claims were fraud, so I trained four models to flag them. In cross-validation, a decision tree got 79.8% right, AdaBoost 82.8%, random forest 83.7% and tuned XGBoost 85.1%.

On **2,000 claims the model had not seen**, XGBoost caught **506 of 699** fraud cases (72.4%) and wrongly flagged 115 of 1,301 good claims. Accuracy was 84.6%, precision 81.5% and F1 0.767.

## Which loans to approve (Python, Scikit-learn)
I used 2,000 personal loans, 26.9% of which defaulted. In the case, turning down a good borrower costs $3K and missing a default costs $15K, so I lowered the cutoff to 0.29.

On the test loans, missed defaults fell from **29 to 8**, but the model also turned down about 100 more good borrowers, so the total cost barely moved, from $699K to $693K.

## Do cleantech startups close more often? (PostgreSQL)
To compare how often startups close, I searched 27,000+ Crunchbase records with `WHERE`, `AND`, `OR` and `ILIKE` filters. **7.01%** of 898 cleantech startups had closed, against 7.9% of all the startups in the data. That gap is small enough to be chance.

## Limits
The data came from class and program assignments, not from a real insurer or lender.
