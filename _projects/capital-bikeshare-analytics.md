---
title: "When 862,444 bike rides happened, and where they didn't"
description: "I looked at 862,444 bike rides in Washington, D.C. to find the busiest hours and the stations hardly anyone uses."
date: "2026-10-28"
tags: ["Python", "Pandas", "Plotly"]
---

## The question
When are the bikes busiest, and which stations hardly get used? This was a Global Career Accelerator project covering **862,444 rides** and **771 stations** in March and April 2024.

## The rides with no station
15% of the rides had no station ID. They turned out to be dockless e-bikes, so I kept them in the totals. I checked the station counts and the share of missing IDs before and after filtering to make sure they stayed in.

## What I found
- The average ride was **18.28 minutes**, but the median was **10**. A small number of long rides pull the average up.
- The busiest commute hours were **5 PM** with **93,224 rides** and **8 AM** with **53,780 rides**.
- The 20 least used stations had **102 rides** between them in two months, 0.0118% of the total. Their docks could be moved.

## Limits
I used Python, Pandas and Plotly. The data covers two spring months, so it says nothing about winter or holidays.
