---
title: "Caught 11 wrong claims in an AI-written sales report"
description: "I checked an AI-written sales report in R and found two errors in the data that had broken its model. After I fixed them, R-squared went from 0.009 to 0.64."
date: "2026-11-12"
tags: ["R", "RStudio", "Statistics"]
---

## The assignment
We were given a sales report written by an AI tool. It read well, but its conclusions didn't match the data. I had to redo the analysis in R and check every number it claimed. The file had 700 sales rep records, 685 after cleaning.

## The two bad rows
- One rep was listed with **70 years** on the job.
- One **$660K** sale was entered as **$660M**.

The AI tool missed both.

## How I found them
- I reran the regressions and checked all **15 claims** one at a time.
- I used Cook's distance to find rows that were pulling the results, VIF to check for overlapping variables, and Breusch-Pagan to check for uneven errors.
- After fixing the two rows, I ran the same checks again to make sure no single row was still controlling the result.

## What changed
- **11 of the 15 claims were wrong.** The other 4 held up.
- R-squared rose from **0.009** (p = 0.622) to **0.6415** (p < 2.2e-16).
- The model's typical error (residual standard error) fell from about **$25.2 million** to about **$75,000**.

## What I took from it
My program encourages us to use AI for analytics, so a lot of the work is judging what it gives you. The hard part is making sure the numbers are right. This was solo work in R and RStudio for a USF statistics course.
