# ForgeCollab
## AI-Powered Project Lifecycle & Collaboration Platform

**Product Requirements Document — v1.0 (Draft)**
**Date:** June 2025
**Status:** Draft for Review
**Classification:** Confidential — Internal Use Only

---

## Table of Contents

1. [Document Control](#1-document-control)
2. [Executive Summary](#2-executive-summary)
3. [Platform Architecture](#3-platform-architecture)
4. [Roles & Permissions](#4-roles--permissions)
5. [Feature Modules](#5-feature-modules)
   - 5.1 [Forum & Communication Layer](#51-forum--communication-layer)
   - 5.2 [Requirement Management](#52-requirement-management)
   - 5.3 [Estimation Engine](#53-estimation-engine)
   - 5.4 [Contract Builder & Legal Workflow](#54-contract-builder--legal-workflow)
   - 5.5 [Internal Team Coordination](#55-internal-team-coordination)
   - 5.6 [Spec-Driven Development Engine](#56-spec-driven-development-engine)
   - 5.7 [Progress Tracking](#57-progress-tracking)
   - 5.8 [Change Impact Analysis & Notifications](#58-change-impact-analysis--notifications)
   - 5.9 [RAG Knowledge System](#59-rag-knowledge-system)
6. [Core Data Model](#6-core-data-model)
7. [Non-Functional Requirements](#7-non-functional-requirements)
8. [Gaps & Future Scope](#8-gaps--future-scope)
9. [Phased Implementation Roadmap](#9-phased-implementation-roadmap)
10. [Document Approvals](#10-document-approvals)

---

## 1. Document Control

| Property | Value |
|---|---|
| Document Title | ForgeCollab — Product Requirements Document |
| Version | 1.0.0 (Draft) |
| Date | June 2025 |
| Author | Engineering / Architecture Team |
| Reviewers | Product Manager, CTO, Lead Architect |
| Status | Draft — Pending Review |
| Classification | Confidential — Internal Use Only |
| Next Review Date | July 2025 |

---

## 2. Executive Summary

ForgeCollab is a multi-tenant, AI-native SaaS platform that unifies the entire software project lifecycle — from client requirement gathering through legal contract signing, feature specification, development tracking, and intelligent progress reporting.

The platform eliminates fragmentation across Jira, Confluence, DocuSign, Slack, and spreadsheets by providing a single, role-aware workspace where every stakeholder — client, product manager, team lead, and developer — operates within their own permission-scoped view, powered by a per-project RAG (Retrieval-Augmented Generation) knowledge system.

> **Core Value Proposition:** ForgeCollab reduces project kickoff time by 60%, eliminates estimation guesswork with AI-driven costing, and provides real-time impact analysis whenever any stakeholder makes a change — giving both service companies and their clients full transparency without compromising confidentiality.

### 2.1 Platform Capability Summary

| Capability | Description | Powered By |
|---|---|---|
| Client Onboarding | Requirement upload, AI rewrite, structured forum | Claude AI + RAG |
| Estimation Engine | 3-tier (Budget/Medium/Premium) AI cost estimation | Claude AI + Pricing DB |
| Contract Builder | AI-generated contracts with custom clauses + OTP signing | Platform Native |
| Spec-Driven Dev | Auto-generated specs, tasks, data models, checklists | SpecForge Skills Engine |
| Progress Tracking | Real-time task completion → feature completion % | Platform Native |
| Change Impact Analysis | Re-estimation + targeted notification on any change | Claude AI |
| RAG Knowledge Base | Per-project isolated document intelligence | pgvector + Claude AI |
| Role-Based Access | Granular permissions, custom roles, multi-tenant | Supabase RLS |

---

## 3. Platform Architecture

### 3.1 Tenancy Model

> **Decision: Multi-Tenant with Per-Org Isolation**
> Although the initial deployment serves a single service company, ForgeCollab is architected as multi-tenant from day one. Each organisation (tenant) has isolated data at the database layer using Supabase Row-Level Security (RLS). This future-proofs the platform for commercial expansion at zero re-architecture cost.

**Tenant Isolation Layers:**

- **Database:** Supabase RLS — every query is automatically scoped to `tenant_id`
- **RAG:** Per-project vector namespace — no cross-project or cross-tenant data leakage
- **Storage:** S3 bucket paths prefixed with `tenant_id/project_id`
- **API:** JWT tokens carry `tenant_id` claim validated on every request

### 3.2 Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| Frontend | Next.js 15 + TailwindCSS + shadcn/ui | SSR, App Router, responsive-first |
| Backend API | FastAPI (Python 3.12) | Async, OpenAPI auto-docs, AI-native |
| Database | Supabase (PostgreSQL + RLS) | Auth + realtime + row-level security |
| AI / LLM | Claude Sonnet (Anthropic API) | Document rewrite, spec gen, estimation |
| RAG / Vector DB | pgvector on Supabase | Per-project isolated namespaces |
| Realtime / Chat | Supabase Realtime + WebSockets | Live forum + notification push |
| File Storage | AWS S3 + CloudFront CDN | Secure doc storage per tenant |
| Task Sync | Jira / Linear / GitHub Issues (pluggable) | Adapter pattern — configurable per org |
| Repo Integration | GitHub / GitLab / Bitbucket API | Configurable per org; spec sync to MD |
| Notifications | In-platform (Supabase RT) + Email (SES) | Dual channel — no SMS v1 |
| Auth | Supabase Auth (JWT + OTP) | SSO-ready, OTP for contract signing |
| Infra / Hosting | AWS ECS + ALB + RDS + S3 | Scalable, HA, multi-region ready |
| CI/CD | GitHub Actions / GitLab CI | Configurable per org preference |
| Monitoring | Datadog + Sentry | APM, error tracking, log aggregation |

### 3.3 High-Level System Architecture

The platform comprises five primary layers:

1. **Presentation Layer** — Next.js 15 web app, responsive for mobile via WebView wrapper
2. **API Gateway** — FastAPI serving REST + WebSocket endpoints, JWT-authenticated
3. **Business Logic Layer** — Domain services: Project, Estimation, Spec, Contract, Notification
4. **AI Orchestration Layer** — Claude API integration for estimation, spec generation, change analysis, and RAG query routing
5. **Data Layer** — Supabase (structured data + auth + realtime), pgvector (embeddings), S3 (files)

---

## 4. Roles & Permissions

### 4.1 Role Hierarchy

ForgeCollab implements a two-sided role model — Service Company roles and Client roles — both operating within the same multi-tenant workspace but with strictly separate permission scopes.

#### 4.1.1 Service Company Roles

| Role | Responsibilities | Key Permissions |
|---|---|---|
| Super Admin | Platform-wide administration, org settings, billing, user management | All permissions including tenant config |
| Product Manager | Client communication, feature breakdown, estimation, team assignment, contract | Full project lifecycle control |
| Finance Approver | Cost estimation review, budget approval, invoicing milestones | Read estimation; approve/reject budget |
| Legal Manager | Contract template management, clause editing, signature coordination | Create/edit contracts; trigger signing |
| Team Manager | Receive feature scope from PM, assign to leads, manage team access | Feature-scoped; manage own team |
| Team Lead | Spec review/approval, task assignment to developers, progress sign-off | Spec approval; task management |
| Developer | Task execution, RAG queries for feature context, progress updates | Assigned tasks only; RAG read |
| QA Engineer | Spec review, test case generation, task sign-off, quality gate | Spec read; test case write; task sign-off |
| DevOps / Infra | Infra cost input, deployment spec review, monitoring configuration | Infra cost; deployment spec; monitoring |

#### 4.1.2 Client Roles

| Role | Responsibilities | Key Permissions |
|---|---|---|
| Client Admin | Primary contact; project creation, contract signing, team management | Full client-side control; sign contract |
| Client Stakeholder | Progress viewing, estimation review, high-level status reporting | Read-only; no write access |
| Client Technical Lead | Tech stack review, architecture feedback, spec commentary | Read specs + tech docs; add comments |

### 4.2 Custom Roles & Permissions

> **Custom Role Engine:** Super Admins can create custom roles by composing granular permissions from a permission registry. Permissions are grouped into: Project (read/write/delete), Estimation (read/approve/edit), Spec (read/write/approve), Contract (read/create/sign), Team (manage/view), RAG (query/write), Notification (configure). A person can hold multiple roles — permissions are merged using a union model (most permissive wins).

### 4.3 Onboarding Flow

**Service Company Onboarding:**
- Service company registers via self-signup with email verification
- Super Admin account created automatically on first registration
- Organisation profile configured: name, logo, timezone, repo provider, default tech skills
- Billing plan selected before going live

**Client Onboarding:**
- Product Manager creates a new project and sends a scoped invite link to the Client Admin
- Client Admin registers via the invite link — account is automatically linked to the project
- Client Admin can then invite Client Stakeholders and Technical Leads from within the platform
- Clients never have access to internal service company communications or team data

---

## 5. Feature Modules

### 5.1 Forum & Communication Layer

The communication layer is the primary interface between Client and Service Company. It combines structured discussion threads with real-time chat channels, all scoped to a project.

#### 5.1.1 Structured Thread Forum

- Threaded topic discussions (GitHub Discussions / Discourse style)
- Topics auto-created on key events: requirement upload, estimation shared, spec published, contract sent
- Rich text with file attachment support (PDF, DOCX, images, HAR files)
- AI-assisted message rewrite — any message can be improved or converted to a technical format by Claude
- Full version history for all edited messages
- Permission-scoped: threads are visible only to roles configured by the PM

#### 5.1.2 Real-Time Chat

- Slack-style channel system per project: `#general`, `#requirements`, `#estimation`, `#specs`, `#progress`
- Internal channels (service company only) and shared channels (with client) clearly labelled
- File sharing, @mentions, and emoji reactions
- Supabase Realtime WebSocket backend — sub-100ms delivery
- Full message search powered by the project RAG system

---

### 5.2 Requirement Management

#### 5.2.1 Client Requirement Submission

- Client uploads requirement documents in any format: DOCX, PDF, TXT, MD, or plain chat message
- AI (Claude) automatically parses, structures, and rewrites the document into a technical specification format
- Client can review the AI-rewritten document and request further revisions in plain language
- All versions of the requirement document are stored with timestamps and diffs
- Documents are indexed into the project RAG immediately on upload

#### 5.2.2 Requirement Versioning & Change Management

- Every change to a requirement creates a new version with a full diff view
- When a requirement changes post-estimation, the system automatically:
  - Flags all impacted features
  - Triggers re-estimation
  - Notifies all relevant stakeholders
- Change approval workflow: scope changes must be approved by both PM and Client Admin before becoming official
- Audit trail: every version, approval, and rejection is logged with actor, timestamp, and reason

---

### 5.3 Estimation Engine

> **AI-Driven Estimation:** The Estimation Engine is the core differentiator of ForgeCollab. It uses Claude AI to analyse the feature breakdown, selected tech stack, team composition, and infrastructure choices to produce a fully itemised estimate across three budget tiers.

#### 5.3.1 Feature Breakdown

- PM triggers feature breakdown from the structured requirement document
- AI generates a hierarchical feature list with dependencies automatically identified
- PM can edit, merge, split, or reprioritise features before proceeding
- Each feature is assigned a complexity rating (S / M / L / XL) used in effort estimation

#### 5.3.2 Tech Stack Selection

- AI recommends a tech stack based on the feature breakdown and requirement context
- PM or Team Manager makes the final selection with option to override any recommendation
- On selection, the platform auto-loads relevant skill guidelines: architecture, backend, frontend, security, QA, deployment — filtered to the chosen stack (e.g. React guidelines for React projects)
- Infra services are tagged per feature: e.g. email → SendGrid, auth → Auth0 / Supabase Auth, monitoring → Datadog

#### 5.3.3 Three-Tier Estimation Model

| Dimension | Budget Tier | Medium Tier | Premium Tier |
|---|---|---|---|
| Philosophy | Open-source first, minimal SaaS costs | Balanced — best-value SaaS tools | Enterprise-grade, best-in-class tooling |
| Infrastructure | Supabase free, Vercel hobby, Cloudflare free | AWS t3.medium, Supabase Pro, Vercel Pro | AWS ECS multi-AZ, RDS Multi-AZ, CloudFront |
| Email Service | Supabase/Resend free tier | SendGrid Essentials (~$20/mo) | SendGrid Pro + IP Warmup (~$90/mo) |
| Monitoring | Sentry free, UptimeRobot | Datadog APM Lite, Sentry Team | Datadog full stack, PagerDuty |
| Auth / SSO | Supabase Auth (free) | Supabase Auth Pro + Social OAuth | Auth0 enterprise + SAML SSO |
| AI Tools | Claude API pay-per-use (~$20–50/mo) | Claude API + GitHub Copilot (~$50–150/mo) | Claude Teams + Copilot Enterprise ($300+/mo) |
| Storage | S3 + CloudFront basic | S3 + CloudFront + intelligent tiering | S3 + CloudFront + multi-region replication |
| Dev Team Cost | Calculated per developer level × hours | Calculated per developer level × hours | Calculated per developer level × hours |

**All estimates include:**
- Feature development cost (by role: developer, lead, QA, DevOps hours)
- Infrastructure cost (monthly recurring + one-time setup)
- Third-party SaaS/API costs (per-feature tagging)
- AI tooling cost (per developer per month)
- Hidden / contingency costs (automatically suggested by AI: SSL certs, domain, CDN, backups)
- One-time vs recurring cost breakdown
- Confidence range: low estimate / most-likely / high estimate

---

### 5.4 Contract Builder & Legal Workflow

#### 5.4.1 Contract Generation

- Legal Manager triggers contract generation from the finalised estimation and feature breakdown
- Claude AI generates a structured legal contract using all project data: scope, features, timeline, cost, and tech stack
- Legal Manager can add, remove, or edit custom clauses on top of the AI-generated template
- Contract sections: Scope of Work, Feature List, Timeline & Milestones, Payment Schedule, IP Ownership, Confidentiality, Change Control, Termination, Dispute Resolution

#### 5.4.2 Controlled Disclosure

Before sending the contract to the client, the PM controls exactly what is shared:

- Feature breakdown document *(selectable)*
- Tech stack and implementation details *(selectable)*
- Estimation — overall total only, or feature-by-feature breakdown *(selectable)*
- Infrastructure cost breakdown *(selectable)*
- Timeline and milestone schedule *(selectable)*

#### 5.4.3 Counter-Proposal & Negotiation Loop

- Client Admin can accept, reject, or counter-propose the contract
- On rejection: PM receives notification and the system presents three counter-proposal options — Budget, Medium, and Premium tiers — automatically adjusting scope, tools, and team allocation
- Counter-proposals are tracked as versions with full diff between them
- Negotiation loop continues until both parties agree or the project is abandoned

#### 5.4.4 E-Signature (Built-in OTP)

- On agreement, both parties receive an OTP via email to their registered address
- Both Client Admin and Legal Manager (or PM) must sign with their OTP to finalise the contract
- Signed contract is timestamped, locked (immutable), stored in S3, and added to the project RAG
- Post-signing: PM manually triggers the transition to the development phase
- Future upgrade path: DocuSign / Adobe Sign adapter (adapter pattern built in from day one)

---

### 5.5 Internal Team Coordination

#### 5.5.1 Feature Assignment to Teams

- PM assigns features to Team Managers — each Team Manager sees only their assigned features
- Team Managers can assign internal dependency tasks to other Team Managers (with PM visibility)
- Team Leads receive task assignments from their Team Manager
- All assignments create an automatic audit entry and send in-platform + email notifications

#### 5.5.2 Communication Boundaries

- Internal channels between PM ↔ Team Manager ↔ Team Lead ↔ Developer are never visible to clients
- Shared channels (client-visible) are explicitly marked and require PM approval to create
- Any document or message shared to the client side triggers a disclosure log entry

---

### 5.6 Spec-Driven Development Engine

> **SpecForge Integration:** The Spec-Driven Development Engine is powered by the SpecForge skills architecture — industry-standard, tech-stack-aware guidelines for architecture, backend, frontend, security, QA, and deployment. Skills auto-load based on the tech stack selected during estimation.

#### 5.6.1 Spec Generation Pipeline

Team Lead or Team Manager triggers spec generation for an assigned feature. AI generates a complete spec package in sequence:

1. Feature Overview & Business Context *(from RAG — pulls requirement docs)*
2. Architecture Decision Records (ADR)
3. Data Model *(entity relationships, field definitions, indexes)*
4. API Contract *(endpoints, request/response schemas, error codes)*
5. UI/UX Flow *(screen flows, component breakdown)*
6. Security Considerations *(auth, authorisation, data validation, OWASP Top 10)*
7. Edge Cases & Error Scenarios
8. Acceptance Criteria & Definition of Done
9. Task Breakdown *(granular, assignable tasks with effort estimates)*
10. Test Cases *(unit, integration, E2E coverage targets)*
11. Deployment & Infra Notes
12. Checklist *(pre-development, development, pre-PR, pre-deploy)*

#### 5.6.2 Spec Output & Sync

- Specs are stored in the platform in a structured, searchable format
- Simultaneously pushed to the configured repository (GitHub / GitLab / Bitbucket) as Markdown files under a `/specs` directory
- Bidirectional sync: edits in the repo update the platform; edits in the platform commit to the repo
- Spec versioning follows semantic versioning (1.0.0, 1.1.0 etc.)

#### 5.6.3 Spec Approval Workflow

- Generated spec enters **Review** state automatically
- Configured approvers (Team Lead, QA Engineer, Team Manager) receive notification
- Approvers can comment, request changes, or approve
- Once all required approvers sign off, spec transitions to **Approved** state and tasks become assignable
- For time-sensitive situations: Super Admin can configure specific features for auto-approval

---

### 5.7 Progress Tracking

#### 5.7.1 Task-Level Tracking

- Every spec generates a task list — each task has: title, description, assignee, effort estimate, status (`Todo` / `In Progress` / `In Review` / `Done`), and linked spec section
- Developers update task status within the platform or via external tracker sync (Jira / Linear)
- Task completion automatically updates feature completion percentage

#### 5.7.2 Feature & Project Roll-Up

- Feature completion % = `completed tasks / total tasks × 100`
- Project completion % = weighted average of all feature completions (weighted by feature complexity size)
- Real-time dashboard: waterfall view, Gantt-style timeline, and summary cards

#### 5.7.3 Permission-Controlled Progress Visibility

- Clients requesting progress status triggers a workflow: **Client Admin requests → Team Manager approves → Client sees approved view**
- Team Manager controls the granularity of what is shared: task-level, feature-level, or project-level only
- PM can override and share progress directly with the client, bypassing Team Manager approval
- All progress share events are logged in the audit trail

---

### 5.8 Change Impact Analysis & Notifications

#### 5.8.1 Change Detection

The system monitors and reacts to changes across all phases:

- **Scope changes:** new features added, features removed, requirement modifications
- **Timeline changes:** milestone date shifts, delay reports
- **Budget changes:** cost overruns, tier changes, vendor price changes
- **Team changes:** developer assigned/unassigned, sick leave, capacity changes
- **Tech stack changes:** library version updates, vendor deprecations

#### 5.8.2 AI-Powered Impact Analysis

On any detected change, Claude AI performs impact analysis:

- Which features are affected?
- How does the timeline shift?
- What is the revised cost estimate?
- What downstream dependencies are at risk?

Impact report is generated within 30 seconds of change detection. Impact severity is rated: **Low / Medium / High / Critical**.

#### 5.8.3 Notification Routing

- **Default:** notifications routed automatically by role (PM for budget/scope, Team Manager for team/timeline, Client Admin for any client-visible changes)
- **Override:** the person initiating the change can modify the recipient list before sending
- **Change approval workflow:** scope changes exceeding 10% effort require explicit approval from PM and Client Admin
- **Delivery:** in-platform real-time notification badge + email digest (configurable: immediate / hourly / daily)

---

### 5.9 RAG Knowledge System

#### 5.9.1 Architecture

- Per-project vector namespace — complete isolation between projects and tenants
- Documents indexed on upload or creation: requirements, specs, estimations, contracts, chat history, progress reports
- Embedding model: OpenAI `text-embedding-3-small` or equivalent (configurable)
- Vector store: pgvector on Supabase — co-located with operational data for simplicity
- Retrieval: hybrid search — vector similarity + keyword BM25 — for high-recall, high-precision results

#### 5.9.2 Role-Aware RAG Querying

| Role | What They Can Query | Restricted From |
|---|---|---|
| Developer | Feature spec, data model, API contract, tech guidelines | Estimation, contract, other teams |
| Team Lead | All feature specs for assigned features, QA docs | Estimation, contract, client data |
| Team Manager | All team features, progress, specs, dependencies | Contract, estimation, other teams |
| Product Manager | Full project: requirements, estimation, specs, progress | Other tenants |
| Client Admin | Requirements, estimation (shared portions), progress reports | Internal specs, team data, internal contracts |
| QA Engineer | Spec, acceptance criteria, test cases, edge cases | Estimation, contract |

---

## 6. Core Data Model

| Entity | Key Fields | Relationships |
|---|---|---|
| Tenant | id, name, plan, settings, created_at | has many Projects, Users |
| User | id, tenant_id, email, roles[], status | belongs to Tenant; many Projects |
| Project | id, tenant_id, client_id, name, status, phase | has many Features, Documents, Contracts |
| Feature | id, project_id, name, complexity, status, assigned_team | has many Tasks, Specs, Estimations |
| Requirement | id, project_id, version, content_url, rag_indexed | belongs to Project |
| Estimation | id, project_id, tier, line_items[], total, approved_by | belongs to Project; has many Features |
| Contract | id, project_id, version, content_url, signed_at, status | belongs to Project; has Signatures |
| Spec | id, feature_id, version, sections{}, status, approved_by | belongs to Feature; has Tasks |
| Task | id, spec_id, title, assignee_id, status, effort_hrs | belongs to Spec; assigned to User |
| Thread | id, project_id, title, visibility, created_by | has many Messages |
| Message | id, thread_id, user_id, content, attachments[], version | belongs to Thread |
| ChatChannel | id, project_id, name, type (internal\|shared) | has many ChatMessages |
| Notification | id, user_id, project_id, type, payload, read_at | belongs to User, Project |
| AuditLog | id, tenant_id, actor_id, action, entity, payload, ts | append-only; belongs to Tenant |
| RagDocument | id, project_id, source_entity, embedding, content_hash | per-project namespace |

---

## 7. Non-Functional Requirements

| Category | Requirement | Target / Metric |
|---|---|---|
| Performance | API response time (p95) | < 400ms for all REST endpoints |
| Performance | AI generation response | < 30s for estimation; < 60s for full spec |
| Performance | Realtime chat delivery | < 100ms end-to-end (Supabase Realtime) |
| Scalability | Concurrent users per tenant | 500 concurrent users without degradation |
| Scalability | Document indexing throughput | 100 documents/minute per project |
| Availability | Platform uptime SLA | 99.9% (< 8.7 hours downtime/year) |
| Security | Data isolation | Zero cross-tenant data leakage (RLS + namespace) |
| Security | Authentication | JWT + OTP; sessions expire in 24h |
| Security | Data at rest | AES-256 encryption (S3 + RDS) |
| Security | Data in transit | TLS 1.3 enforced |
| Compliance | Audit trail | Tamper-proof append-only log; 7-year retention |
| Compliance | GDPR / Data residency | Data residency configurable per tenant |
| Accessibility | Web accessibility | WCAG 2.1 AA compliance |
| Mobile | Responsive web | 100% feature parity on tablet/mobile browser |
| Mobile | Native mobile (v1) | WebView wrapper (iOS + Android) — read/notify |

---

## 8. Gaps & Future Scope

### 8.1 Out of Scope — v1

- In-platform document editor (Google Docs style) — deferred to v2
- Native DocuSign / Adobe Sign e-signature integration — v2 adapter
- SMS notifications — v2
- AI code generation directly within the platform — v3
- Time tracking & timesheet integration — v2
- Invoice generation & payment processing — v2

### 8.2 Architectural Future-Proofing Built In

- Multi-tenant architecture ready for commercial SaaS expansion
- E-signature adapter pattern: swap OTP → DocuSign with zero business logic change
- Task tracker adapter: plug in Jira, Linear, or GitHub Issues via a common interface
- Repo adapter: plug in GitHub, GitLab, or Bitbucket — same sync logic
- AI provider abstraction: swap Claude for another LLM without refactoring business logic

### 8.3 Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| AI hallucination in estimation / spec | Medium | High | Human review gates; confidence scoring |
| Cross-tenant data leakage via RAG | Low | Critical | pgvector namespace isolation + RLS |
| Contract legal validity (OTP signature) | Medium | High | Add DocuSign adapter in v2; legal review |
| Repo sync conflicts (bidirectional) | Medium | Medium | Last-write-wins + conflict flagging UI |
| AI API cost overrun at scale | Medium | Medium | Token budget per project; usage dashboard |
| Scope creep from custom role permutations | Low | Medium | Role audit log; permission change approvals |

---

## 9. Phased Implementation Roadmap

| Phase | Duration | Deliverables | Exit Criteria |
|---|---|---|---|
| Phase 0 | 2 weeks | Infra setup: AWS, Supabase, CI/CD, repo structure, env config | Environments live; CI/CD green |
| Phase 1 | 6 weeks | Auth, multi-tenant, role engine, user management, basic project CRUD | All roles can log in; RLS verified |
| Phase 2 | 8 weeks | Forum + chat, requirement upload, RAG indexing, AI rewrite | Client can submit and query requirements |
| Phase 3 | 8 weeks | Estimation engine (3-tier), tech stack selector, skills auto-load | PM can produce full estimate |
| Phase 4 | 6 weeks | Contract builder, controlled disclosure, OTP signing, negotiation loop | End-to-end contract flow works |
| Phase 5 | 10 weeks | Spec engine, SpecForge skills integration, repo sync, spec approval flow | Full spec generated & pushed to repo |
| Phase 6 | 6 weeks | Task tracking, progress roll-up, permission-gated progress sharing | Real-time progress dashboard live |
| Phase 7 | 4 weeks | Change impact analysis, notification engine, email delivery, audit log | Any change triggers correct notification |
| Phase 8 | 4 weeks | Mobile WebView wrapper, WCAG 2.1 AA audit, performance optimisation, UAT | Platform ready for production launch |

> **Total Estimated Timeline:** Phase 0 through Phase 8 — approximately **54 weeks (13–14 months)** with a team of 1 PM, 2 full-stack developers, 1 AI/ML engineer, 1 QA engineer, and 1 DevOps engineer. Phases 1–4 can be partially parallelised to reduce calendar time to **10–11 months**.

---

## 10. Document Approvals

| Name | Role | Signature | Date |
|---|---|---|---|
| | Product Manager | | |
| | Lead Architect | | |
| | CTO / Engineering Head | | |
| | Legal Reviewer | | |

---

*© 2025 ForgeCollab — All Rights Reserved. This document is confidential and intended solely for internal use.*

*— End of Document —*
