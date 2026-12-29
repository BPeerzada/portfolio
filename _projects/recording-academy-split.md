---
title: "Recording Academy website split evaluation"
description: "Multi-year traffic evaluation across 1,857 daily rows (2017 to 2023) that caught an engagement drop left out of an AI-drafted executive memo."
date: "2026-11-05"
tags: ["Python", "Pandas", "Plotly"]
---

## The Problem
In February 2022, The Recording Academy split `recordingacademy.com` from `grammy.com`. Leadership needed to know whether the split improved steady engagement outside of annual award-night traffic spikes.

## What I Did
Completed as a Global Career Accelerator Python case study:

- Merged six traffic CSV tables into **1,857 daily observation rows** covering 2017 through 2023 in Python (`Pandas` and `Plotly`).
- Compared bounce rate and average visit time before and after the February 2022 split across both sites.
- Audited an AI-written executive memo draft against the underlying site metrics before finalizing recommendations.

## The Result
- Quantified broadcast seasonality: GRAMMY Show Night reached **1.39M daily visits** (43x the daily average), and Q2 2023 traffic (1.43M) far exceeded comparable windows like the AMAs (37.8K).
- On `recordingacademy.com`, bounce rate improved from **41.58% to 33.67%** and average visit time rose from **102.85s to 128.50s**.
- Caught a major omission in the AI memo: it celebrated the `recordingacademy.com` gain while leaving out that `grammy.com` visit time fell from **102.85s to 82.99s** post-split.

## How It Was Checked
Recomputed pre-split and post-split averages separately for both domains in Pandas and checked every chart value against the executive summary text.

## Tools and Limits
Built with Python, Pandas, and Plotly for a portfolio case study using provided historical traffic extracts.
