---
title: "Cut the modeled cost of missed appointments by 54%"
description: "Our team of four compared nine models on data from 22 dental offices to decide which patients should get a reminder call."
date: "2026-12-10"
tags: ["Python", "Scikit-learn", "XGBoost"]
---

## Who should get a call?
In this class case, a missed appointment costs **$105**, seven times as much as an unneeded reminder call at **$15**, but the front desks can only make about 300 calls a day for roughly 1,000 appointments. A model built only for accuracy ignores both of those limits, so we had to figure out who to call.

## Cleaning the data
The data had missing wait times, impossible ages and distances, insurance names spelled many different ways, and repeated records. We fixed five problems in all and removed 28 duplicate training rows (3,030 down to 3,002).

## Picking a model
We tried nine models in Python with `Scikit-learn` and `XGBoost`. Logistic regression won, with a test ROC AUC of **0.8099**. We set its cutoff so the call list fits the 300-call limit.

## What it saved
- It caught **60%** of no-shows with about 281 calls per 1,000 appointments.
- The modeled cost per 1,000 appointments was **$12,995**, against **$28,381** with no calls. That's **54% lower**.
- Calling 300 patients at random would cost about **$23,150**, so most of the saving comes from choosing the right people.
- Calling everyone would be cheaper on paper ($10,946), but it takes 1,000 calls a day.

## Does it need age or insurance?
We didn't want the call list to depend on a patient's age or insurance, so we took both out and ran it again. The list stayed about 99% the same.

## Limits
The savings are estimates from a class case. No clinic has used this.
