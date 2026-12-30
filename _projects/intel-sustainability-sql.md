---
title: "Which old devices are worth reusing?"
description: "I used SQL on 601,740 simulated device records to see which used devices save the most energy when they are reused."
date: "2026-11-20"
tags: ["SQL", "PostgreSQL"]
---

## The question
Which used devices save the most energy and carbon when they're reused? This was a SQL project in the Global Career Accelerator program, and the data is **simulated**.

## The queries
I joined `intel.device_data` to `intel.impact_data` (**601,740 records**) in PostgreSQL with a `LEFT JOIN`. I used CTEs, `CASE WHEN` to group devices by age, and `SUM() OVER (PARTITION BY region)` for the regional totals.

I counted the rows before and after each join to make sure none were duplicated.

## Older devices save more
- Devices over 6 years old saved **48.02 kWh** each, while devices 3 years or newer saved **19.07 kWh**, so the older ones saved about **2.5 times** as much. In the write-up I recommended collecting more of them, though the numbers are simulated.
- Each reused device saved about **2.4 times** as much carbon in Asia (**0.0155 t CO2**) as in Europe (**0.0064 t CO2**).
- Across all the records, reuse saved **15.49M kWh** and **6,768.42 metric tons of CO2** a year.

## Limits
These are not Intel's real numbers. I worked in PostgreSQL through SQLPad.
