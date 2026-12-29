---
title: "Intel device reuse analysis (601,740 simulated records)"
description: "PostgreSQL case study on 601,740 simulated device records showing older devices save about 2.5x the energy when repurposed."
date: "2026-11-20"
tags: ["SQL", "PostgreSQL"]
---

## The Problem
Hardware reuse programs only maximize environmental return when teams target the right device age bands and regional grids. The goal was to join inventory records with impact metrics to see where repurposing saves the most energy and carbon per device.

## What I Did
Completed as a Global Career Accelerator SQL project using **simulated data** with illustrative results:

- Joined `intel.device_data` and `intel.impact_data` across **601,740 simulated records** in PostgreSQL (SQLPad) using `LEFT JOIN`, multi-step CTEs, `CASE WHEN` age bands, and `SUM() OVER (PARTITION BY region)` window functions.
- Compared energy and carbon savings per device across age groups and geographic regions.

## The Result (Simulated Data)
- Quantified **15.49M kWh/year** and **6,768.42 metric tons of CO2/year** in illustrative savings across the 601,740 records.
- Devices older than 6 years saved **48.02 kWh per unit**, roughly **2.5x** the savings of devices 3 years or newer (**19.07 kWh per unit**).
- Carbon savings per device in Asia (**0.0155 t CO2**) were roughly **2.4x** Europe (**0.0064 t CO2**).

## How It Was Checked
Reconciled exact `COUNT(*)` totals before and after joins to verify zero duplicate fan-out across age cohorts and regions.

## Tools and Limits
Completed in PostgreSQL (SQLPad). Per the assignment, the dataset is simulated and the resulting savings are illustrative rather than audited corporate sustainability figures.
