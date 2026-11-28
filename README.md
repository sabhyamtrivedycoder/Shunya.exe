# Shunya.exe - Full Stack Spatial & Cyber Application

An interactive, simulation-driven educational platform and spatial design system designed to introduce developers and security practitioners to modern application defense and custom-crafted web engineering.

---

## Documentation Links

As required by the evaluation specifications, the following primary documents provide full architectural, governance, and technical specifications:

* **System Design & Architecture Document:** [DESIGN.md](./DESIGN.md)
* **AI Tooling & Transparency Disclosure:** [AI_USAGE.md](./AI_USAGE.md)
* **Backend API Repository & Setup Guide:** [shunya-api on GitHub](https://github.com/sabhyamtrivedycoder/shunya-api)

---

## Live Deployment Links

* **Hosted UI Application:** [https://sabhyamtrivedycoder.github.io/Shunya.exe/](https://sabhyamtrivedycoder.github.io/Shunya.exe/)
* **Browser Authentication Portal:** [https://sabhyamtrivedycoder.github.io/Shunya.exe/login/](https://sabhyamtrivedycoder.github.io/Shunya.exe/login/)
* **Hosted API Base URL:** `https://shunya-api.onrender.com/api/v1/`

---

## Evaluation Demo Accounts

The browser portal provides three pre-configured role-based accounts:

1. **System Administrator:** `demo_admin`
2. **Security Auditor:** `demo_auditor`
3. **Scanner Technician:** `demo_technician`

Passwords for evaluation are submitted confidentially via the assessment form and are ready for one-click verification on the login portal.

---

## Core Capabilities & Stack

* **Next.js 16 App Router:** Production static export (`output: 'export'`) hosted on GitHub Pages.
* **React 19 & TypeScript:** Full strict type safety (`strict: true`).
* **Hardware-Accelerated 3D WebGL:** Interactive Three.js spatial scenes with React Three Fiber and Drei.
* **Tailwind CSS v4 & Framer Motion:** Responsive design, high-contrast cyber theme, and fluid micro-interactions.
* **Django REST Framework API:** Dedicated companion service providing challenge verification, scenario telemetry, and metrics.

---

## Local Development & Setup

### 1. Installation

```bash
git clone https://github.com/sabhyamtrivedycoder/Shunya.exe.git
cd Shunya.exe
npm install
```

### 2. Running Local Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` (or `http://localhost:3000/login/`).

### 3. Typecheck & Build

```bash
npm run typecheck
npm run build
```

---

## Automated Playwright Testing

To execute the non-interactive Playwright test suite from the UI repository root:

```bash
npm test
```

This command runs end-to-end tests verifying portal availability, role button selectors, form submissions, and authenticated session state transitions across all three demo accounts.

---

## Companion API Setup Instructions

For instructions on configuring, migrating, and launching the Django REST API backend, refer to the [shunya-api README](https://github.com/sabhyamtrivedycoder/shunya-api#readme).

---

## License

MIT License. Authored and maintained by Sabhyam Trivedy (sabhyamtrivedy@gmail.com).
