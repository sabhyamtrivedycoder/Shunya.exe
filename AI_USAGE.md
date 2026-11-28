# AI Usage and Tooling Transparency Disclosure (AI_USAGE.md)

This document provides a transparent accounting of AI tool usage throughout the development and submission process for the IIT Bombay Full Stack Design Round.

---

## 1. Scope of AI Assistance

Modern AI development assistants (including Antigravity and code intelligence tooling) were utilized as accelerated software engineering co-pilots across the following specific dimensions:

1. **Boilerplate and Scaffolding:**
   * Rapid generation of initial Next.js TypeScript directory structures and Tailwind utility wrappers.
   * Scaffolding initial Django REST Framework ViewSet and serializer signatures from architectural data models.

2. **Test Automation and Test Cases:**
   * Authoring end-to-end browser test assertions for Playwright (`tests/auth.spec.ts`).
   * Generating edge-case test payloads for the Django flag verification suite (`api/tests.py`).

3. **Documentation Synthesis:**
   * Accelerating formatting of technical documentation (`DESIGN.md`, `README.md`, OpenAPI endpoint tables).

---

## 2. Engineering Decisions Governed by Human Architecture

All core engineering, architectural standards, and validation were designed and directed by human engineering oversight:

1. **System & Security Architecture:**
   * Design of the 3-tier Role-Based Access Control (RBAC) privilege model (`demo_admin`, `demo_auditor`, `demo_technician`).
   * Decision to decouple secret flag digests via one-way SHA-256 hashing to ensure secret flags are never leaked in API payloads.
   * 3D WebGL scene construction using custom geometry shaders and orbit controls in Three.js.

2. **Code Verification and Quality Assurance:**
   * Strict type safety enforcement via TypeScript 5.8 (`tsc --noEmit`).
   * Production static compilation testing (`next build`).
   * Automated verification of 0 lint errors, 0 test failures, and 0 emojis across all code and commit trees.

---

## 3. Tooling Summary

| Tool / Assistant | Purpose | Verification Mechanism |
|---|---|---|
| Antigravity AI Engine | Architectural co-pilot, scaffolding, and verification orchestration | Static typechecking, manual review, and git audit |
| Playwright CLI | Headless browser end-to-end automation | Non-interactive test runs |
| Django Test Runner | Backend unit and contract validation | `python manage.py test` execution |
