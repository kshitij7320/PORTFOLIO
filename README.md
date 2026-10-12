# Kshitij Himanshu — SDE Portfolio & Systems Architecture

> **Live Dark Slate / Stealth Terminal Bento Grid Portfolio** engineered for high-density information presentation, interactive telemetry simulations, and production-grade software engineering practices.

---

## ⚡ Tech Stack & Architecture

- **Core**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Custom CSS Design Tokens
- **Motion & Compositor Animations**: Motion (`motion/react`) with zero-layout-thrashing GPU transforms
- **Icons**: Lucide React + Custom SVG Brand Primitives
- **Design Philosophy**: Asymmetric 12-Column Responsive Bento Grid (Linear / Raycast / Apple stealth dark aesthetic)

---

## 📐 Bento Grid Structure (12-Column Asymmetric Canvas)

| Cell # | Component | Span (Desktop) | Description & Features |
|---|---|---|---|
| **Cell 1** | `HeroCell` | Col 8, Row 2 | High-impact headline, live status badge with pulsing emerald indicator, core tech stack ribbon, prominent "Download Resume" & "Contact Me" CTAs. |
| **Cell 2** | `AlgorithmicCell` | Col 4, Row 1 | 500+ DSA problems solved across LeetCode, CodeChef, and HackerRank. Visual breakdown meters for Graph Algorithms, Dynamic Programming, and System Design. |
| **Cell 3** | `TelemetryCell` | Col 4, Row 1 | Real-time cluster telemetry: 30k+ active users, 40% Redis query latency reduction, 99.9% uptime SLA, and live simulated p99 jitter (~24ms). |
| **Cell 4** | `MoodifyCaseStudyCell` | Col 7, Row 2 | Primary Case Study: Real-Time AI Audio Engine (WebRTC + MediaPipe at 15 FPS, Express/Redis backend). Interactive emotion-state selector, real-time vector inference, and animated audio spectrum visualizer. |
| **Cell 5** | `ArchitectureViewerCell` | Col 5, Row 2 | Interactive Distributed System Architecture Viewer diagramming data path: `[Client WebRTC (15 FPS)] -> [JWT Guard] -> [Redis Cache] -> [Node.js Express Controller] -> [MongoDB/ImageKit]`. Includes clickable node inspector and interactive "Trace Path" packet simulator. |
| **Cell 6** | `InstaScaledCaseStudyCell`| Col 6, Row 1 | Secondary Case Study: Scaled Social Platform with 8 RESTful APIs, Mongoose compound indexing, Multer + ImageKit payload optimization (-35%), and Redis JWT blacklisting (-38% unauthorized logins). |
| **Cell 7** | `TerminalCommandCell` | Col 6, Row 1 | Embedded mini-CLI console simulating commands (`whoami`, `cat skills.json`, `run-healthcheck`, `view-contact`, `clear`) plus global `Cmd + K` trigger. |
| **Cell 8** | `ExperienceCell` | Col 8, Row 1 | Professional experience at Coding Club India (5 shipped modules, 15+ fixed race conditions, -12% error rate) and Bluestock Fintech (IPO and Stock Exchange engines). |
| **Cell 9** | `ContactDockCell` | Col 4, Row 1 | One-click copy email feedback (`kshitij.mern@gmail.com`), GitHub & LinkedIn direct access, PGP cryptographic hash verification (`sha256:...`). |

---

## ⌨️ Global Shortcuts & Interactive Features

- **`Cmd + K` / `Ctrl + K`**: Triggers full-screen Command Palette with fuzzy search and quick navigation.
- **Resume Modal**: Printable, downloadable CV viewer highlighting verified credentials.
- **Mobile Bottom Dock**: Optimized thumb-zone dock for iOS/Android touch targets (min 44×44px).
- **Interactive Packet Simulation**: Trace real-time telemetry through each microservice node.

---

## 🚀 Getting Started Locally

```bash
# Install dependencies
npm install

# Run Vite development server
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```
