# DESIGN.md — Immersive 3D Network Universe Portfolio

## Design Read
Reading this as: immersive 3D personal developer portfolio & interactive network-node mini-game for general visitors, recruiters, and engineering leads, in a dark orbital telemetry style, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Owner & Context
- **Background:** Telecommunication Systems student, Network Engineering, AI/ML & RAG research, Full-stack Web Development.
- **Identity Placeholders (R-23 / R-38):** Kept cleanly configurable in `src/data/portfolioData.ts` (`[NAMA LENGKAP]`, `[EMAIL PLACEHOLDER]`, `[GITHUB PLACEHOLDER]`, `[LINKEDIN PLACEHOLDER]`) until owner supplies final personal links.
- **Clarity First:** Every section and interactive node speaks in plain everyday language first ("Menjaga jaringan kantor tetap online", "Membaca sentimen komentar warga") with an optional expandable technical drawer for stack and repository files.

## Palette (R-29: 2 Core Colors + 1 Primary Accent on Dark Neutral Surfaces)
- **Neutral Dark Surfaces:**
  - Deep space canvas: `#070B12`
  - Obsidian glass / panel: `#0F1522`
  - Elevated card surface: `#161F30`
  - Primary text: `#F1F5F9`
  - Secondary text: `#A8B3C4`
  - UI boundary border: `#68778D`
- **Primary Accent (1):**
  - Signal Cyan (`#22D3EE`): Primary CTAs (`#070B12` text on `#22D3EE` fill), active network arcs, focus highlights.
- **Core Signal Colors (2):**
  - Research Amber (`#F59E0B` / `#FBBF24`): AI/RAG focus nodes, mission objective markers, and keyboard focus rings.
  - Fault Coral (`#FB7185`): Anomaly / disconnected node alert in the 3D mini-game (always paired with explicit `GANGGUAN` / `OFFLINE` text label).

## Typography (R-06)
- **Headings & Body:** `Plus Jakarta Sans` — clean geometric legibility for general readers and recruiters at both display (`clamp(2rem, 4.5vw, 3.75rem)`) and body (`16px`) scale.
- **Technical Readouts:** `IBM Plex Mono` — reserved strictly for node IDs, coordinates, and repository file paths.

## 3D Performance Budget (Ryzen 5 3500U / 8 GB RAM / Integrated GPU)
- Procedural low-poly geometries only (icosahedron wireframe globe, instanced star particles <= 260, instanced node markers).
- `<Canvas dpr={[1, 1.5]}>` with `@react-three/drei` `<AdaptiveDpr pixelated />` and `<PerformanceMonitor>`.
- No heavy bloom/DOF postprocessing pipelines; emissive material contrast carries visual depth.
- Full WebGL detection + `ErrorBoundary` + `prefers-reduced-motion` static CSS/SVG fallback.
- `OrbitControls enableZoom={false}` so scroll-driven storytelling never gets hijacked by the 3D canvas.
