---
title: "Intel Sustainability Impact Analysis (601,740 Devices)"
description: "PostgreSQL portfolio analysis on 601,740 simulated device records quantifying illustrative energy and carbon savings using CTEs, conditional aggregations, and regional window functions."
date: "2026-11-20"
tags: ["SQL", "PostgreSQL", "Analytics"]
---

## Business Question
Completed as a Global Career Accelerator (GCA) SQL portfolio project using **simulated data** with illustrative results. Hardware refresh programs generate measurable environmental returns only when repurposing targets the right device age cohorts and regional energy grids. The goal was to join device inventory records (`intel.device_data`) with environmental impact metrics (`intel.impact_data`) to identify where repurposing delivers the highest energy and carbon savings per unit.

## SQL Methodology
- Joined `intel.device_data` and `intel.impact_data` across **601,740 simulated repurposed device records** using `LEFT JOIN`, multi-stage CTEs, `CASE WHEN` age-band bucketing, and `SUM() OVER (PARTITION BY region)` window functions in PostgreSQL (SQLPad).
- Audited row-level join coverage to confirm zero duplicate fan-out and exact `COUNT(*)` reconciliation across device age groups and geographic regions.

## Key Findings (Simulated Data)
- **Total Illustrative Impact:** Quantified **15.49M kWh/year** in energy savings and **6,768.42 metric tons of CO2/year** avoided across the 601,740 simulated device records.
- **Age-Cohort Leverage:** Devices older than 6 years saved **48.02 kWh per unit**, roughly **2.5x** the savings of newer devices aged 3 years or less (**19.07 kWh per unit**).
- **Regional Grid Disparity:** Carbon savings per repurposed device in Asia (**0.0155 metric tons CO2/device**) were roughly **2.4x** higher than in Europe (**0.0064 metric tons CO2/device**), pointing to clear geographic prioritization for future refresh cycles.
