---
title: "Caught more than twice as many missed production targets"
description: "Leak-free expanding-window ML (USF team of three) on 1,197 factory team-days, lifting recall from 31% to 72% alongside a fairness and privacy review."
date: "2026-12-08"
tags: ["Python", "Scikit-learn"]
---

## The Problem
Factory supervisors need early warning before a production team misses its daily output target (26.9% miss rate across 1,197 team-days in public garment manufacturing data). Standard random train/test splits leak future shifts into training and overstate real performance.

## What I Did
Working in a three-person USF team:

- Built a chronological expanding-window split (943 training team-days, 254 later test team-days) comparing Logistic Regression, Random Forest, and K-Nearest Neighbors in Python (`Scikit-learn`).
- Led the fairness, privacy, and operational pilot review, breaking down recall by department and scoping supervisor guardrails.

## The Result
- Tuned Random Forest caught **49 of 68** missed production targets on the test window, up from **21 of 68** for the Logistic Regression baseline.
- Raised recall from **31%** to **72%** (F1 0.5385).
- Tradeoff made explicit: the model also raised **65 false alarms against 11** for the baseline.

## How It Was Checked
Tested statistical stability with 5,000 paired date-bootstrap resamples (95% CI: -0.0288 to +0.2776) and audited recall across departments, exposing a large gap between Finishing (84.9% recall) and Sewing (26.7% recall). Based on that gap, I recommended a four-week shadow trial with supervisor overrides before anyone relies on alerts.

## Tools and Limits
Built with Python and Scikit-learn (Logistic Regression, Random Forest, and KNN). This was a university class project on public factory data; the model never warned real supervisors.
