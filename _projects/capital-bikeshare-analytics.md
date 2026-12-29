---
title: "Capital Bikeshare fleet and station analysis (862,444 rides)"
description: "Python and Plotly operational analysis of 862,444 Washington, D.C. rides across 771 stations to map commute peaks and rebalancing targets."
date: "2026-10-28"
tags: ["Python", "Pandas", "Plotly"]
---

## The Problem
Bike-share fleets run out of bikes at peak commuter hours while low-traffic docks sit idle. To prioritize dock rebalancing accurately, you first have to separate real commuter usage from skewed trip averages and missing station IDs.

## What I Did
Completed as a Global Career Accelerator Python project analyzing **862,444 rides** across **771 stations** (March to April 2024):

- Investigated why 15% of rows had null station IDs and verified they represented dockless e-bike trips rather than corrupted logs, keeping them in total demand counts.
- Compared mean versus median trip duration and segmented hourly volume by time of day and station utilization.

## The Result
- Exposed heavy duration skew: mean ride time was **18.28 minutes**, whereas the true median trip was **10.0 minutes**.
- Mapped sharp weekday commuter surges at **5:00 PM (93,224 rides)** and **8:00 AM (53,780 rides)**.
- Flagged the bottom 20 stations representing just **102 combined rides (0.0118% of total volume)** as candidates for dock redistribution.

## How It Was Checked
Verified station counts and null-ID shares before and after filtering so dockless e-bike rides were never silently dropped from system-wide totals.

## Tools and Limits
Built with Python, Pandas, and Plotly on two months of public spring trip data; winter weather and holiday seasonality would require a full-year pull.
