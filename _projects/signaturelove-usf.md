---
title: "An internal app for recognition, feedback and HR issues"
description: "A working app I designed and built during my Compass Group Co-Op. It covers recognition, anonymous ratings of leaders and issue tracking."
date: "2026-12-18"
tags: ["Next.js", "TypeScript", "PostgreSQL"]
---

## Why it's needed
Recognition can be hard to track when it lives on paper forms and in scattered messages. Handoffs between shifts can get lost the same way. Staff also need a way to be honest about a leader without being identified.

## What I built
I talked to HR, employees and students, then wrote the product and privacy rules. I built the prototype with AI coding tools and reviewed the database design, logic and security myself.

It's a full-stack app in TypeScript, React, Next.js, PostgreSQL, Drizzle ORM and Zod, with **50 database tables, 53 API routes and 44 pages**.

## Who can see what
- Tier and points are tracked separately, so spending points never lowers your tier.
- Leader ratings stay locked until **5 people** have answered, which makes it hard to guess who gave which score.
- Each role sees only what it needs. Changes to sensitive records are logged.

## Testing it
**34 automated checks** test the business rules, the 5-response lock and what each role can see.

## Where it stands
I presented the prototype to leadership as a pilot proposal, with 13 interactive slides and a 2-minute narrated demo. It has not been rolled out. The demos use sample data, and company figures stay private. The build also uses Docker.
