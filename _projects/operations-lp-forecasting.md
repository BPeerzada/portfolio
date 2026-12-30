---
title: "Planning shifts and production, and forecasting demand"
description: "Three planning problems solved in Excel Solver and one forecast in R, from my operations and forecasting classes."
date: "2026-11-18"
tags: ["Excel Solver", "R", "Optimization"]
---

These are four problems from my USF classes: how many people to put on each shift, how much to make each week, which products to make, and how to forecast demand.

## Staffing a 24/7 schedule (Excel Solver)
I set up shifts that overlap so every hour has enough people at the lowest daily wage cost. Modeled wages came out **13.4% lower ($813 a day)** with every hour covered.

## Six weeks of production (Excel Solver)
I planned regular production, overtime and inventory. Shadow prices showed which limits were holding the plan back. The lowest modeled cost was **$1.11M**.

## Which products to make (Excel Solver)
I worked out how much of each product to make with the labor and materials available. The best mix made **$136,880** in modeled profit.

## Forecasting demand (R)
The first forecast was a simple trend. I added the seasonal pattern using multiplicative decomposition. R-squared went from **0.486 to 0.943**, and the error (RMSE) dropped **75.5%**, from **5,343 to 1,307**.

## Checks and limits
I checked each Solver answer against its limits and looked at the forecast's residuals. All of the savings are modeled results from class cases.
