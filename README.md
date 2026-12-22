# Network Universe 3D: Interactive Developer Portfolio

Interactive 3D developer portfolio built with **React 19**, **TypeScript**, **Three.js**, **React Three Fiber**, **Drei**, **Framer Motion**, and **Tailwind CSS**, designed for smooth performance on integrated GPUs.

## Key Features

- **Interactive 3D Network Globe (`src/components/three/NetworkUniverseCanvas.tsx`):** Low-poly wireframe globe with interconnected project nodes, orbital rings, and an interactive **3D Network Recovery Mini-Game** where visitors restore disconnected nodes.
- **Scroll-Driven Camera Chapters (`src/App.tsx`):** IntersectionObserver chapters guide camera transitions across Network Engineering, Field Systems, and AI/RAG Research.
- **Accessible Technical Inspector & Searchable Archive (`src/components/sections/`):** Plain-language project summaries upfront with a modal for technical stack and repository file paths, plus keyword/domain filtering.
- **Hardware-Conscious Performance & Fallbacks:** Procedural low-poly geometry (no heavy `.glb` assets), instanced stars, `dpr={[1, 1.5]}`, `<PerformanceMonitor>`, `<AdaptiveDpr>`, lazy-loaded 3D chunk, `prefers-reduced-motion` support, and a 2D SVG fallback (`FallbackUniverse.tsx`) when WebGL is unavailable.

## Local Development

```bash
npm install
npm run dev
```

To verify types, lint rules, and production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Customizing Identity

Update `OWNER_PROFILE` in `src/data/portfolioData.ts` with your name, email, GitHub, and LinkedIn links.
