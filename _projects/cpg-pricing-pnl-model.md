---
title: "CPG Pricing Optimization and P&L Model"
description: "A quarterly P&L, Solver price-elasticity model, and regional expansion breakeven analysis built in Excel for a USF data modeling class."
date: "2025-12-05"
tags: ["Excel Solver", "Financial Modeling", "Pricing Analytics"]
---

This was a solo Excel data modeling project from my USF course (`ISM 4547`, Fall 2025). The case tracks a snack food manufacturer selling 10 products across three categories (Chocolates, Cookies, and Cereal), four US regions, 12 retail accounts, and 12 sales reps over one quarter (Jan to Mar).

## Quarterly revenue and P&L performance
I built monthly revenue, gross margin, bonus expense, and profit tables across all 10 products and four regions.

- Total quarterly revenue came to **$10.94M**: Chocolates led at **$6.02M**, followed by Cookies (**$3.42M**) and Cereal (**$1.49M**).
- Gross margin stayed steady between **69.31%** (East) and **69.72%** (South), with North generating the highest gross margin dollars at **$2.15M**.
- After operating costs and rep bonuses, profit margins were **8.92%** in January (**$341K**), **1.96%** in February (**$66.6K**), and **7.33%** in March (**$272K**).

## Price-elasticity optimization (Excel Solver)
Using 90-day average daily volumes and price elasticity, I ran Excel Solver across all 10 products with a +/-15% price cap, then checked the result with a 1% price-grid sensitivity table.

- On Caramel Fudge Squares (the top seller), lowering the price from **$4.00 to $3.68** lifted modeled daily volume from **8,881 to 10,191 units** for **$25,284/day** in profit.
- On Peanut Butter Crunch, moving from **$2.70 to $2.37** raised modeled daily volume from **5,522 to 6,949 units** for **$11,242/day** in profit. The 1% grid table confirmed the peak around a -12% price move.

## Regional expansion and breakeven analysis
Comparing company sales against regional market potential showed West led at **30.66%** share, while South trailed at **14.22%** out of an **$18.84M** quarterly market.

- Lifting South to **20%** market share requires **$1.09M** in added quarterly sales (**$12,107/day**).
- Against a **$1.6M** R&D investment for a new product at **$4.00** per unit (**$1.20** unit cost), the model reached breakeven in **4.45 months** (**403,693 units**) and generated **$3.09M** in modeled first-year profit.

## Sales productivity and pay adjustments
I compared revenue per rep across regions: West averaged **$423.7K/month** per rep, while South averaged **$223.2K/month**. Against a 35x salary-productivity ceiling, North, East, and West needed targeted salary raises rather than cuts, while South needed **$230.5K/month** in added revenue to reach the target ratio.

## Limits
All products, accounts, and financial numbers are modeled figures from a USF class dataset, not a live company P&L. Price-elasticity gains assume competitors hold their prices steady during the modeled 90-day window.
