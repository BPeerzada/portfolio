---
title: "SignatureLove USF: Internal Operations Pilot Platform"
description: "Full-stack Next.js and PostgreSQL pilot platform built during Chartwells Co-Op to modernize shift recognition, anonymous upward feedback, and issue reporting."
date: "2026-12-18"
tags: ["TypeScript", "Next.js", "PostgreSQL", "Operations"]
---

## Overview & Context
Built during my Student Success Co-Op with Chartwells Higher Education (Compass Group USA) at USF Dining Services. Large hourly teams need fair recognition, safe ways to give feedback, and clear handoffs between shifts. SignatureLove USF is a working full-stack prototype and leadership pilot proposal designed to unify those workflows under clear operational and privacy guardrails.

*Project status: Working internal prototype and pilot proposal presented to campus leadership (not deployed in live production).*

## Technical Architecture
- **Stack:** TypeScript 5.8, React 19, Next.js 15 (App Router), PostgreSQL 17, Drizzle ORM, Zod validation, and Docker.
- **Scale & Verification:** 50 relational database tables, 53 REST API routes, 44 App Router pages, and 34 automated QA checks built using structured AI-assisted engineering workflows (Claude, ChatGPT, Gemini) with manual schema, logic, and security review.
- **Data:** Demo uses sample data only. Company figures and internal processes are not shown.

## Core Operational Guardrails
1. **Separated Recognition Economy:** Splits non-spendable tier progression points from spendable wallet points so long-term standing is never penalized when associates redeem rewards.
2. **Privacy-Protected Upward Feedback:** Locks anonymous manager and unit ratings until at least 5 responses accumulate, protecting individual associates from re-identification.
3. **Role-Based Access:** Each role sees only what it needs, and changes to sensitive records are logged.
4. **Leadership Rollout Package:** Delivered alongside a 13-slide interactive HTML executive briefing and a 2-minute narrated walkthrough demo.
