---
title: "Caught more than twice as many missed production targets"
description: "Our team of three built a model that warns when a factory team is likely to miss its daily target. It caught 72% of the misses. The baseline caught 31%."
date: "2026-12-08"
tags: ["Python", "Scikit-learn"]
---

## The question
Can you tell ahead of time that a production team will miss its target? In this public garment factory data, teams missed on 26.9% of 1,197 team-days.

## Testing it fairly
If you split the data at random, the model learns from days that come after the ones it's tested on. So we split by date, with 943 team-days for training and the 254 that came after for testing. Inside the training days, we tuned on earlier dates and checked on later ones.

We compared logistic regression, random forest and K-nearest neighbors in `Scikit-learn`.

## What it caught
- The random forest caught **49 of 68** missed targets (72%). The logistic regression baseline caught **21** (31%).
- It also raised more false alarms: **65, against 11** for the baseline.
- F1, which balances the two, went from about 0.42 to 0.5385.

## How sure are we?
Not fully. We resampled the test dates 5,000 times to see how steady the F1 gain was. The 95% range ran from -0.0288 to +0.2776. That includes zero, and there were only 12 test dates, so it needs more data.

## Who it works for, and who it doesn't
I led the fairness and privacy review. The model caught 84.9% of misses in Finishing but only 26.7% in Sewing. Because of that, I recommended a four-week trial where supervisors can overrule it before anyone relies on the alerts.

## Limits
This was a class project on public data. No factory has used it.
