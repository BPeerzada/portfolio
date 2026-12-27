---
title: "SignatureLove USF: Internal Operations Pilot Platform"
description: "Full-stack Next.js and PostgreSQL pilot platform built during Chartwells Co-Op to modernize shift recognition, anonymous upward feedback, and HR escalation workflows across 5 campus dining units."
date: "2026-12-18"
tags: ["TypeScript", "Next.js", "PostgreSQL", "Operations"]
---

## Overview & Context
Built during my Student Success Co-Op with Chartwells Higher Education (Compass Group USA) at USF Dining Services. Frontline dining operations across high-volume campus locations face fragmented recognition tracking, inconsistent feedback channels, and manual HR escalation handoffs. SignatureLove USF is a working full-stack prototype and leadership pilot proposal designed to unify those workflows under clear operational and privacy guardrails.

*Project status: Working internal prototype and pilot proposal presented to campus leadership (not deployed in live production).*

## Technical Architecture
- **Stack:** TypeScript 5.8, React 19, Next.js 15 (App Router), PostgreSQL 17, Drizzle ORM, Zod validation, and Docker.
- **Scale & Verification:** 50 relational database tables, 53 REST API routes, 44 App Router pages, and 34 automated QA checks built using structured AI-assisted engineering workflows (Claude, ChatGPT, Gemini) with manual schema, logic, and security review.
- **Scope:** Modeled around 5 USF dining units (Juniper, The Hub, Argos, Catering, and P.O.D. Market).

## Core Operational Guardrails
1. **Separated Recognition Economy:** Splits non-spendable tier progression points from spendable wallet points so long-term standing is never penalized when associates redeem rewards.
2. **Privacy-Protected Upward Feedback:** Locks anonymous manager and unit ratings until at least 5 responses accumulate, protecting individual associates from re-identification.
3. **Role-Gated HR Escalation:** Routes sensitive HR cases exclusively to the HR Manager role with complete immutable audit trails across state transitions.
4. **Leadership Rollout Package:** Delivered alongside a 13-slide interactive HTML executive briefing and a 2-minute narrated walkthrough demo.
