---
title: "The Recording Academy Website Split Evaluation"
description: "Multi-year digital analytics evaluation across 1,857 daily traffic rows (2017-2023) assessing the Feb 2022 site split and catching an AI executive-memo omission."
date: "2026-11-05"
tags: ["Python", "Pandas", "Plotly", "Product Analytics"]
---

## Objective
Completed as a Global Career Accelerator (GCA) Python portfolio project framed as an executive brief for digital strategy leadership. In February 2022, The Recording Academy split `recordingacademy.com` from `grammy.com`. The goal was to measure whether the split improved sustained audience engagement outside of annual broadcast spikes.

## Analysis & Findings
- Consolidated 6 CSV traffic tables into **1,857 daily observation rows** covering **2017 through 2023** in Python (`Pandas` and `Plotly`).
- Quantified extreme event seasonality: GRAMMY Show Night reached **1.39M daily visits** (**43x** the normal daily average), and Q2 2023 traffic (**1.43M**) dwarfed comparable award-cycle windows such as the AMAs (**37.8K**).
- **Post-Split Tradeoff:** On `recordingacademy.com`, bounce rate improved from **41.58% to 33.67%** and average dwell time rose from **102.85s to 128.50s**.
- **Human-in-the-Loop QA Catch:** Audited an AI-drafted executive memo and caught a major omission: it praised the `recordingacademy.com` lift while hiding that `grammy.com` dwell time fell from **102.85s to 82.99s** post-split, ensuring leadership saw the full cross-property tradeoff.
