# shunya.exe

**Make your vibe-coded website look custom-crafted.**

`shunya.exe` is an AI-native design-engineering studio and educational agency helping founders, indie hackers, and teams in India and globally turn generic AI-generated UIs (Lovable, Bolt, v0, Cursor) into distinctive, high-converting products.

## Core Capabilities

- **Interactive 3D Spatial Craft Core (`Three.js` / `React Three Fiber`)**: Real-time WebGL hero sculpture with live `WIREFRAME` vs `CRAFTED` mode switching and interactive orbit controls.
- **Interactive Before & After Lab + 3D Z-Depth Layer Stack**: Live side-by-side comparison paired with an interactive 3D UI layer inspector showing why flat AI templates fail and how structural craft fixes them.
- **Learn the Craft Playbook & 1-on-1 Coaching**: Practical rules and custom agent design-system prompts so builders never ship generic UI again.
- **Dual-Market INR / USD Scope Estimator**: Real-time project configuration and sprint estimation for India and international clients.

## Stack

- Next.js 16 App Router (`output: 'export'` static export, zero `index.html`)
- React 19 + TypeScript
- Three.js + React Three Fiber + `@react-three/drei`
- Tailwind CSS v4 + Framer Motion + Lucide Icons
- GitHub Actions -> GitHub Pages CI/CD (`out/`)

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Static Export

```bash
npm run typecheck
npm run build
```
