---
title: "Finding better prices for a snack company"
description: "I built a profit model for a snack company in Excel, then used Solver to find the best price for each of its 10 products."
date: "2026-05-07"
tags: ["Excel Solver", "Financial Modeling", "Pricing Analytics"]
---

This was a solo project for my Excel data modeling class at USF in Spring 2026. The case is a snack company with 10 products (chocolates, cookies and cereal), 12 store accounts and 12 sales reps across four regions. The data covers three months of daily sales, January to March 2022.

## Finding the best prices (Excel Solver)
The case says how much each product's sales rise when its price drops. I used Solver to find the price that makes the most daily profit for each product, without moving any price more than 15%.

Every price came down, by 2% to 14%. Together, the new prices raised modeled daily profit from about **$84,500 to $87,100, or 3.1%**.

- **Caramel Fudge Squares**, the top seller, went from **$4.00 to $3.68**. Daily sales rose from 8,881 to 10,191 units, and daily profit reached $25,284, about $420 more than before.
- **Peanut Butter Crunch** went from **$2.70 to $2.37**. Daily sales rose from 5,522 to 6,949 units, and daily profit reached $11,242, about $470 more. I also tested this one at every 1% step in price, and the peak was at about 12% off.

## Where the money comes from
- Revenue for the three months was **$10.94M**: $6.02M from chocolates, $3.42M from cookies and $1.49M from cereal.
- Gross margin was almost the same in every region, from 69.31% in the East to 69.72% in the South. The North earned the most, at $2.15M.
- After fixed costs, salaries and bonuses, the company kept 8.92% of revenue in January ($341K), only 1.96% in February ($66.6K) and 7.33% in March ($272K).

## Growing in the South
The company had 30.66% of the market in the West but only **14.22%** in the South, which is its biggest market at $18.84M for the three months. Getting to 20% would take **$1.09M** more in sales over three months, or $12,107 a day.

The case asks how long a new $4.00 cereal would take to earn back **$1.6M** in R&D:

- Counting revenue only, at 5% yearly interest, it takes **4.45 months** and 403,693 units. The case says to leave out production costs here.
- With the $1.20 it costs to make each unit, I get a little over 6 months and about 571,000 units.
- In its first year, the product would earn **$3.09M** before the R&D cost, or about $1.49M after it.

## Sales reps and pay
West reps brought in **$423.7K** a month each, against **$223.2K** in the South. The case treats pay as fair when a region earns no more than $35 for every $1 of salary. By that rule, reps in the North, East and West were due raises. The South would need **$230.5K** more revenue a month to reach it.

## Limits
This is a class case, not a real company. The price results assume that competitors keep their own prices the same.
