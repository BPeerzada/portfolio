---
title: "An internal app for recognition, feedback and HR issues"
description: "A working app I designed and built during my Compass Group Co-Op. It covers recognition, anonymous ratings of leaders and issue tracking."
date: "2026-12-18"
tags: ["Next.js", "TypeScript", "PostgreSQL"]
---

## Why I built it
I started at Compass Group working shifts, so I saw the problem before I tried to solve it. There wasn't an easy way for employees to raise a concern, or to see how they could move forward. Recognition can also be hard to track when it lives on paper forms and in scattered messages, and handoffs between shifts can get lost the same way. So I designed an app for that and built it with AI coding tools.

Before I built anything I talked to HR, employees and students, and then wrote the product and privacy rules.

## The hard part was making it safe to be honest
If people are going to rate their leaders, they need to know nobody can get back at them for it. So leader ratings stay locked until **5 people** have answered, which makes it hard to guess who gave which score.

## What it does
People earn points for good work and can redeem them for rewards. Tier and points are tracked separately, so spending points never lowers your tier. There's also a board where anyone can raise an issue and others can vote on it, and the manager gets an alert.

Each role sees only what it needs, and changes to sensitive records are logged. It's a full-stack app in TypeScript, React, Next.js, PostgreSQL, Drizzle ORM and Zod, with **50 database tables, 53 API routes and 44 pages**. I reviewed the database design, logic and security myself.

## Testing it
**34 automated checks** test the business rules, the 5-response lock and what each role can see.

## Where it stands
It's a working prototype and it has not been rolled out. I presented it to leadership as a pilot proposal, with 13 interactive slides and a 2-minute narrated demo. The demos use sample data, and company figures stay private. The build also uses Docker.
