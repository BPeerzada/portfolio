---
title: "Garment Production Early-Warning ML & Fairness Audit"
description: "Leak-free expanding-window ML (3-person USF team) across 1,197 team-days lifting missed-target recall by +41.2 percentage points (65 false alarms vs. 11 baseline) while auditing department-level fairness disparities."
date: "2026-12-08"
tags: ["Python", "Scikit-Learn", "Responsible AI"]
---

## Operational Problem
Completed as the USF `ISM 4541` Final Project (**3-person team**). Manufacturing supervisors need early warning before a production team misses its daily output target (`26.9%` historical miss rate across **1,197 team-days**), but random train/test splits leak future operational shifts and overstate live performance.

## Leak-Free Modeling & Statistical Validation
- Built a chronological expanding-window pipeline (**943** training team-days, **254** held-out future test team-days) comparing Logistic Regression, Random Forest, and K-Nearest Neighbors in Python (`Scikit-learn`).
- Tuned Random Forest lifted test recall by **+41.2 percentage points** over Logistic Regression (from **30.9%** to **72.1%**, **F1 0.5385**), catching **49 of 68** missed-target days while trading off higher alert volume (**65** false alarms vs. **11** for Logistic Regression).
- Quantified performance uncertainty with **5,000 paired date-bootstrap resamples** (95% CI: **-0.0288 to +0.2776**), keeping uncertainty explicit rather than overstating point estimates.

## Fairness, Privacy & Pilot Design
- Owned the responsible AI audit, uncovering a sharp operational disparity: Finishing teams reached **84.9% recall** compared to **26.7% recall** in Sewing, showing why department-level calibration is required before floor rollout.
- Scoped a **4-week shadow-mode pilot** with mandatory supervisor overrides and audit logging so frontline leads validate alerts before tying any operational action to model scores.
