---
title: "Capital Bikeshare Fleet & Station Analysis (862,444 Rides)"
description: "Python and Plotly operational analysis of 862,444 Washington, D.C. rides across 771 stations identifying commuter peaks, dockless null behavior, and rebalancing targets."
date: "2026-10-28"
tags: ["Python", "Pandas", "Plotly", "Operations"]
---

## Scope & Data Engineering
Completed as a Global Career Accelerator (GCA) Python Milestone. Analyzed **862,444 Capital Bikeshare trips** across **771 docking stations** (March to April 2024) using Pandas and Plotly to uncover fleet utilization patterns and dock rebalancing opportunities.

## Key Analytical Findings
- **Dockless E-Bike Null Preservation:** Discovered that **15%** of rides had null station IDs tied to dockless e-bike trips rather than corrupted logs, preserving those records instead of dropping them blindly.
- **Duration Skew:** Exposed heavy right-skew in trip length: mean ride duration was **18.28 minutes**, whereas the true median ride was **10.0 minutes**, changing how fleet turnover and pricing tiers should be modeled.
- **Commuter Peak Concentration:** Mapped sharp weekday commuter surges peaking at **5:00 PM (93,224 rides)** and **8:00 AM (53,780 rides)**.
- **Underutilized Dock Rebalancing:** Identified the bottom 20 stations accounting for only **102 combined rides (0.0118% of volume)** as prime candidates for dock redistribution toward high-demand commuter corridors.
