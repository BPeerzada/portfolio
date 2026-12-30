---
title: "Did splitting the Recording Academy website work?"
description: "The Recording Academy split its website in two. I checked whether it worked, and found that an AI-written memo had left out the bad half of the answer."
date: "2026-11-05"
tags: ["Python", "Pandas", "Plotly"]
---

## The question
In February 2022, The Recording Academy split `recordingacademy.com` from `grammy.com`. The case asked whether the split helped on ordinary days, away from the traffic spike on award night. This was a Global Career Accelerator project.

## The data
I worked with six traffic files in Python (`Pandas` and `Plotly`), from 2017 into 2023. **1,857 of those days** came before the split, when both sites were one.

## Before and after
- On `recordingacademy.com`, fewer people left after one page (**41.58%** before, **33.67%** after). The average visit went from **102.85 to 128.50 seconds**.
- On `grammy.com`, the average visit fell from **102.85 to 82.99 seconds**.
- On awards nights, the site averaged **1.39M** visitors, 43 times an ordinary day.
- From April to June 2023, grammy.com had **1.43M** visitors. The American Music Awards site had **37.8K** over the same months.

## What the memo left out
An AI-written memo reported the gain on recordingacademy.com but didn't clearly deal with the drop on grammy.com. I caught it by working out the averages again for each site and checking them against the memo.

## Limits
The program supplied the traffic files.
