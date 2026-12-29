---
title: "An internal app for recognition, feedback and HR issues"
description: "Working full-stack prototype designed and built during my Compass Group Co-Op to modernize shift recognition, anonymous upward feedback, and role-based issue tracking."
date: "2026-12-18"
tags: ["Next.js", "TypeScript", "PostgreSQL"]
---

## The Problem
Large hourly teams need fair recognition, safe ways to give upward feedback, and clear handoffs between shifts. Paper forms and scattered messages make it hard to track recognition consistently or let staff speak honestly without fear of being identified.

## What I Did
I gathered input from HR, employees, and students, wrote the product and privacy rules, and built a working prototype using AI-assisted coding workflows paired with manual schema, logic, and security review:

- Built a full-stack application in TypeScript, React, Next.js, PostgreSQL, Drizzle ORM, and Zod validation (50 database tables, 53 REST API routes, and 44 pages).
- Separated non-spendable tier standing from spendable reward wallet points so redeeming rewards never lowers long-term recognition progress.
- Locked anonymous upward feedback behind a 5-response minimum threshold so no one can guess who submitted an individual score.
- Implemented role-based access so each role sees only what it needs, with changes to sensitive records logged in an audit trail.

## The Result
Delivered a working prototype, a 13-slide interactive briefing, and a 2-minute narrated walkthrough demo as a pilot proposal for leadership.

## How It Was Checked
Verified core business rules, privacy locks, and role boundaries with 34 automated QA checks using sample data only.

## Tools and Limits
Built with Next.js, TypeScript, PostgreSQL, Drizzle ORM, Zod, Docker, and automated QA checks. This is a working internal prototype and pilot proposal built with AI coding tools; it is not deployed in production, and all demos use sample data with company figures kept private.
