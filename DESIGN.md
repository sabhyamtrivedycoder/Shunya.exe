# System Architecture and Design Document (DESIGN.md)

## 1. Executive Summary & Problem Context

Shunya.exe is an educational cybersecurity and spatial engineering web application built to bridge the gap between theoretical security concepts and hands-on defense engineering. The platform combines interactive 3D WebGL visualizations with authenticated challenge environments and realistic vulnerability simulations.

This document outlines the end-to-end design specifications, client architecture, Role-Based Access Control (RBAC) hierarchy, and Django REST backend integration.

---

## 2. Frontend Architecture (UI Repository)

### 2.1 Technology Stack
* **Framework:** Next.js 16 App Router with static export capabilities (`output: 'export'`).
* **Language:** TypeScript 5.8 with strict typing (`strict: true`, no implicit any).
* **UI Components & Styling:** React 19, Tailwind CSS v4, Lucide Icons, and Framer Motion.
* **3D Spatial Engine:** Three.js with React Three Fiber (`@react-three/fiber`) and Drei (`@react-three/drei`) utilizing hardware-accelerated WebGL canvases.
* **Testing:** Playwright (`@playwright/test`) for headless browser testing across role authentication flows.

### 2.2 Component Hierarchy
```text
src/
├── app/
│   ├── layout.tsx             # Root layout with dark cybersecurity theme and typography
│   ├── page.tsx               # Landing page with 3D spatial craft hero & interactive labs
│   └── login/
│       └── page.tsx           # Multi-role authentication portal for evaluation accounts
├── components/
│   ├── HomePageClient.tsx     # Client-side container handling dynamic interactive components
│   ├── three/
│   │   ├── HeroCraftScene.tsx # 3D mesh wireframe sculpture with orbit controls
│   │   ├── CraftLayersScene.tsx # 3D Z-depth layer explosion inspector
│   │   └── TiltCard.tsx       # Physics-based hover tilt wrapper
│   ├── sections/              # Case studies, pricing models, and service matrix
│   └── layout/                # Responsive navigation and status badges
└── data/                      # Structured configuration models and scope estimators
```

---

## 3. Role-Based Access Control (RBAC) Architecture

The application enforces strict separation of privileges across three evaluation roles:

| Username | Role Title | Privilege Level | Scope of Permissions |
|---|---|---|---|
| `demo_admin` | System Administrator | `SUPERUSER` | Full administrative control, scenario authoring, telemetry access, system diagnostic tools. |
| `demo_auditor` | Compliance & Security Auditor | `AUDITOR` | Challenge submission review, payload traces, metrics extraction, and audit log analysis. |
| `demo_technician` | Diagnostic & Scanner Technician | `TECHNICIAN` | Sandbox execution, diagnostic telemetry, scenario flag verification, and solve testing. |

### Session Management & Authentication Flow
1. **Client Selection:** Reviewers choose one of the three accounts on the `/login/` portal or input credentials manually.
2. **Credential Handshake:** Credentials authenticate against the backend authentication service.
3. **Token Issuance:** Client receives an HMAC-signed bearer session token and caches user permissions in local session state.
4. **Context Injection:** React client hydrates active role privileges, updating UI capabilities dynamically.

---

## 4. Backend API Integration & Data Contracts

The UI connects to the official Django REST Framework backend service:
* **API Repository:** [shunya-api](https://github.com/sabhyamtrivedycoder/shunya-api)
* **Hosted API Base URL:** `https://shunya-api.onrender.com/api/v1/`

### Primary Contract Endpoints

* `GET /api/health/`: Probes service health, database status, and API version.
* `GET /api/scenarios/`: Retrieves paginated list of active cybersecurity challenges without exposing secret flags.
* `GET /api/scenarios/{slug}/`: Retrieves detailed challenge instructions, difficulty tier, and sanitized hints.
* `POST /api/scenarios/{slug}/submit-flag/`: Validates candidate flag submission against SHA-256 digest on backend.
* `POST /api/telemetry/`: Receives client interaction telemetry and anomalous payload logs.

---

## 5. Security & Isolation Strategy

1. **Zero Secret Leakage:** Flag hashes and secret keys are never transmitted to client bundles or serialized in list endpoints.
2. **CORS Isolation:** Backend explicitly configures permitted HTTP methods and origins for production and staging domains.
3. **Automated Verification:** Non-interactive Playwright test suite runs against the live hosted build to verify DOM stability, accessibility, and role switching.
