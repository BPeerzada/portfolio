---
title: "Operations linear programming and time-series forecasting"
description: "Excel Solver optimization cutting modeled 24/7 staffing wages 13.4% alongside R multiplicative seasonal decomposition cutting forecast RMSE 75.5%."
date: "2026-11-18"
tags: ["Excel Solver", "R", "Optimization"]
---

## The Problem
Service and manufacturing schedules fail when staffing or production plans ignore shift overlap rules, inventory holding limits, or seasonal demand swings. Across four quantitative operations models at USF, the goal was to optimize daily staffing, multi-week production, product mix, and demand forecasting under explicit constraints.

## What I Did
- **24/7 Shift Staffing LP (Excel Solver):** Formulated an integer linear program assigning overlapping shift patterns to meet hourly demand minimums at lowest daily wage cost.
- **Six-Week Manufacturing & Inventory LP (Excel Solver):** Modeled regular production, overtime capacity, and inventory carry-over across six weeks while inspecting shadow prices to pinpoint binding capacity bottlenecks.
- **Product-Mix LP (Excel Solver):** Allocated constrained labor and material inputs to maximize contribution margin.
- **Seasonal Demand Forecasting (R):** Replaced a simple trend baseline with multiplicative seasonal decomposition in R to capture recurring seasonal amplitude.

## The Result
- **24/7 Staffing LP:** Cut modeled daily wages by **13.4% ($813/day)** without violating hourly coverage floors.
- **Six-Week Production LP:** Solved for a **$1.11M minimum modeled total cost** across production, overtime, and inventory.
- **Product-Mix LP:** Reached **$136,880 modeled profit** with clear shadow-price priorities for capacity expansion.
- **R Time-Series Forecasting:** Lifted explained variance from **R-squared = 0.486 to 0.943** and cut forecast error (**RMSE**) by **75.5%** (from **5,343 down to 1,307**).

## How It Was Checked
Verified feasibility of every Solver solution against all hourly, inventory, and non-negativity constraints via sensitivity and shadow-price reports, and validated the R seasonal model on residual diagnostics and out-of-sample RMSE reduction.

## Tools and Limits
Built with Microsoft Excel Solver (LP/IP) and R (RStudio) for USF operations and forecasting coursework; all cost and wage reductions are modeled results on course case datasets.
