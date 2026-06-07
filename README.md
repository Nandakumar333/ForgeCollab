# ForgeCollab — AI-Powered Project Lifecycle & Collaboration Platform (Prototype)

ForgeCollab is an enterprise-grade project lifecycle management and collaboration platform tailored for Service Companies and their Clients. This repository contains the **fully functional, interactive client-side prototype** built according to the Product Requirements Document (PRD v1.0).

The prototype is implemented as a premium Single Page Application (SPA) using vanilla HTML, CSS, and JavaScript. It features a modern, high-fidelity dark-mode interface with glassmorphism effects, reactive state, role-based access controls, and a simulated Claude AI engine with typing animations.

---

## 🚀 Quick Start

Since the prototype is a static SPA, it does not require a database or backend server. However, because it uses ES6 features and client-side routing, it should be served via a local web server to function correctly.

### Serving the Application

You can serve the directory using any static web server. Here are the simplest methods:

#### Option 1: Using Python (Recommended)
If you have Python installed, run this command in your terminal inside the project directory:
```bash
python -m http.server 8080
```
Then open [http://localhost:8080](http://localhost:8080) in your browser.

#### Option 2: Using Node.js / npx
If you have Node.js installed, run:
```bash
npx http-server -p 8080
```
Then open [http://localhost:8080](http://localhost:8080) in your browser.

#### Resetting Prototype State
If you want to clear your changes and restore the prototype to the default mock data, click the **Reset Data** icon (circular arrow) in the top-right corner of the header.

---

## 🎭 The Role Switcher (Demo Guide)

A core feature of ForgeCollab is its **fine-grained, role-based access control (RBAC)**. The prototype includes a **floating Role Switcher panel** (located in the bottom-right corner of the screen or by clicking your profile name in the sidebar).

Use the Role Switcher to toggle between **12 distinct roles** and observe how the interface dynamically adapts:

| Role Group | Role | Key Permissions & UI Behaviors |
| :--- | :--- | :--- |
| **Service Company** | **Super Admin** | Full access to settings, custom role builders, billing, and system audit logs. |
| | **Product Manager** | Drives the project lifecycle. Can edit requirements, trigger estimations, generate contracts, and approve specs. |
| | **Finance Approver** | Has access to the **Estimation** module to review costs and select the active development tier. |
| | **Legal Manager** | Has access to the **Contract** module to view, modify clauses, and manage client-disclosure settings. |
| | **Team Manager** | Focuses on resource allocation. Can assign features/specs to specific Team Leads. |
| | **Team Lead** | Translates features into specs. Can approve specs, break down tasks, and assign items to developers. |
| | **Developer** | Task-focused execution. Can view assigned specs, update task statuses (Kanban board), and chat. |
| | **QA Engineer** | Quality assurance view. Reviews acceptance criteria, updates test execution status, and logs feedback. |
| | **DevOps / Infra** | Deployment and infrastructure monitoring. Manages repository synchronization and pipeline status. |
| **Client Side** | **Client Admin** | Client manager. Receives notifications for approvals, signs contracts via OTP, and coordinates client invites. |
| | **Client Technical Lead** | Provides technical comments on specifications and reviews API contracts. |
| | **Client Stakeholder** | Read-only access to progress dashboards, Gantt charts, and shared discussion channels. |

---

## 🛠️ Feature Modules Implemented

The prototype implements all **9 functional blocks** from the PRD:

### 1. Unified Dashboard
- **Role-Aware Views**: PMs see project lifecycles, developers see active tasks, and clients see milestones.
- **Metrics Dashboard**: Visual cards showing active tasks, progress percentages, and phase status.
- **Activity Feed**: Real-time event log showing actions taken across the project.

### 2. Communication & Collaboration (Forum & Chat)
- **Threaded Forums**: Create discussion threads with internal vs. shared (client-visible) privacy boundaries.
- **Slack-Style Chat**: Simulated live-chat channels (`#general`, `#requirements`, `#specs`, `#progress`) with automated typing replies, emoji reactions, and file uploads.
- **AI Copywriting Assistant**: Clean up draft messages or rewrite them for a professional/technical tone.

### 3. Requirement Management & AI Parser
- **Simulated File Upload**: Upload requirements documents (Word, PDF, Markdown).
- **AI Parsing & Rewriting**: Shows an interactive before-after comparison as the simulated AI structures raw requirements into clean, functional requirements.
- **Scope Change Alert**: Modifying requirements post-contract displays a **Change Impact Analysis** analyzing budget, timeline, and team impact.

### 4. 3-Tier Estimation Engine
- **Hierarchical Breakdown**: View requirements broken down into individual features.
- **Technology Stack Selector**: Toggle framework/infrastructure options with live tooltips outlining relevant skills.
- **Multi-Tier Costs**: Compare Budget, Balanced, and Premium tiers with development, infra, SaaS, and AI costs.

### 5. Contract Builder & Legal Workflow
- **AI Contract Generation**: Drafts agreement sections based on the selected estimation tier.
- **Controlled Disclosure Checklist**: Hide or show specific feature/cost details from the client-facing proposal.
- **OTP Signing Flow**: Interactive 2-factor verification simulation to lock and sign the contract.

### 6. Spec-Driven Development (SDD)
- **Incremental Generation**: PMs/Leads can generate detailed technical specifications (ADRs, schemas, UX flows) feature-by-feature.
- **Approval Workflows**: Review comments and multi-stage sign-offs by Team Leads and Client Tech Leads.
- **Sync status**: Simulated GitHub/GitLab integration badges indicating code-to-spec compliance.

### 7. Progress Tracking & Teams
- **Kanban Board**: Drag-and-drop tasks from *Todo* to *Done* to automatically update feature completion.
- **Gantt Chart**: Time-based visualization of phases and active milestones.
- **Progress Sharing Controls**: Share detailed progress logs with the client or restrict view to high-level milestones.

### 8. RAG Knowledge Base
- **Natural Language Querying**: Query a project-specific RAG system (e.g. *"What is our authentication strategy?"*).
- **Role-Filtered Responses**: A Developer query returns technical architecture and code paths; a Client query returns user-facing features.
- **Document Citations**: Responses list cited source files from the index.

### 9. Admin Settings & Audit Log
- **Custom Role Builder**: Compose custom permission sets.
- **Audit Logs**: An append-only, searchable log of all user actions (role changes, contract signings, spec approvals).

---

## 🏗️ Architecture & Codebase Structure

The application is structured logically to separate global infrastructure, data layers, and UI modules:

```
ForgePrototype/
├── index.html              # Main SPA HTML Shell
├── css/
│   ├── design-system.css   # Global variables, typography, color palette, animations
│   ├── layout.css          # Layout grids, sidebar, header topbar, modal overlays
│   ├── components.css      # Reusable UI widgets (cards, buttons, tabs, badges, forms)
│   └── modules.css         # Styling rules specific to individual feature modules
├── js/
│   ├── app.js              # Application core initialization, event routing, and shared UI helpers
│   ├── store.js            # Central localStorage store with reactive pub/sub listeners
│   ├── router.js           # Client-side hash router supporting role-based access guards
│   ├── ai-simulator.js     # Simulated AI text generator featuring realistic typing animation
│   └── modules/
│       ├── dashboard.js    # Renders the role-aware dashboard page
│       ├── forum.js        # Handles threaded forums & Slack-style live chat modules
│       ├── requirements.js # Manages document upload, AI rewrite, stack selection, and estimation
│       ├── contract.js     # Manages contract drafting, negotiation, OTP signing, and specs
│       ├── progress.js     # Renders Gantt charts, Kanban boards, and Team manager views
│       └── rag.js          # Renders RAG panel, Org Settings, and the Audit Log table
├── data/
│   └── mock-data.js        # Seed data for "ShopVerse", mock users, files, and audit logs
└── ForgeCollab_PRD_v1.0.md # Original product requirements document
```

---

## 🎨 Design Systems & UI Highlights

- **Palette**: Deep Navy (`#0b0f19`) and Slate backgrounds, Electric Blue primary action accents, Emerald green for success/budgets, and Amber/Rose for warnings and critical alerts.
- **Glassmorphism**: Visual panels utilize translucent backdrops (`backdrop-filter: blur()`), subtle border glows, and linear gradient highlights.
- **Micro-Animations**: Transitions on hover, collapsible sidebars, and realistic staggered loading skeletons for AI-generated lists.
