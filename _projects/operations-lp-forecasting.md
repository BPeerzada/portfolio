---
title: "Planning shifts and production, and forecasting visitors"
description: "Four planning problems solved in Excel Solver and one forecast in R, from my statistical programming class."
date: "2026-11-18"
tags: ["Excel Solver", "R", "Optimization"]
---

These come from two assignments in my USF statistical programming class. Each one starts with a written case, and I had to turn it into a model.

## Staffing a 24-hour restaurant (Excel Solver)
The case is a truck stop restaurant that needs a different number of servers every hour. I built two schedules that cover every hour at the lowest wage cost.

- With only full-time staff on 8-hour shifts, wages came to **$6,085 a day**.
- With some part-time staff added during the day, they came to **$5,272**. That's **$813 a day less, or 13.4%**.

The part-timers cost less per hour and fill the short rushes. The catch is that the owner in the case trusts her full-timers more, so the cheaper plan isn't automatically the one she'd pick.

## Six weeks of production (Excel Solver)
A company that assembles game consoles has six weeks of orders to fill. I planned regular time, overtime, subcontracting and storage so every order ships. The lowest cost was **$1.11M**, with stock between 0 and 80 units.

## Which products to make (Excel Solver)
A pottery shop sells seven products and has limited clay, labor and demand. The best mix made **$136,880** in profit for the month, after labor.

## What to bring more of (Excel Solver)
A pizza stand at a festival wants the most revenue from the ingredients it has. The shadow prices showed that sauce mattered most. Each extra fluid ounce would add **$3.22** in revenue. Extra dough or cheese would add nothing, because some was left over.

## Forecasting visitors (R)
I had 54 quarters of data on Australian visitors to the United States, from late 1998 to early 2012. A straight trend line explained only 49% of the variation, because visits jump every first quarter.

I worked out how high or low each quarter usually runs, took that pattern out, fit the trend, and put the pattern back. Without the seasonal swings, the trend explained 94% (R-squared went from **0.486 to 0.943**). The typical error (RMSE) dropped **76%**, from **5,434 to 1,308**.

## Limits
The savings are modeled results from class cases. I measured the forecast on the same quarters I built it from, so I don't know yet how well it predicts new ones.
