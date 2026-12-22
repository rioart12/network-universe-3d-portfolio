import { Suspense, lazy, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  NETWORK_NODES,
  NodeProject,
  OWNER_PROFILE,
  STORY_CHAPTERS,
} from './data/portfolioData'
import { isWebGLAvailable, prefersReducedMotion } from './utils/webgl'
import { playPulseTone } from './utils/sound'
import { SceneErrorBoundary } from './components/three/SceneErrorBoundary'
import FallbackUniverse from './components/three/FallbackUniverse'
import Navbar from './components/sections/Navbar'
import NodeInspectorModal from './components/sections/NodeInspectorModal'
import ProjectArchiveSection from './components/sections/ProjectArchiveSection'

const NetworkUniverseCanvas = lazy(() => import('./components/three/NetworkUniverseCanvas'))

export default function App() {
  const [webglSupported] = useState(() => isWebGLAvailable())
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion())
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false,
  )

  const [selectedNode, setSelectedNode] = useState<NodeProject>(NETWORK_NODES[0])
  const [activeChapterIdx, setActiveChapterIdx] = useState(0)
  const [missionActive, setMissionActive] = useState(false)
  const [faultNodeId, setFaultNodeId] = useState<string | null>(null)
  const [repairedCount, setRepairedCount] = useState(0)
  const [missionFeedback, setMissionFeedback] = useState<string | null>(null)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [modalNode, setModalNode] = useState<NodeProject | null>(null)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024)
    window.addEventListener('resize', onResize)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onMotionChange)
    return () => {
      window.removeEventListener('resize', onResize)
      mq.removeEventListener('change', onMotionChange)
    }
  }, [])

  // Scroll-driven camera chapter observer
  useEffect(() => {
    const chapterEls = STORY_CHAPTERS.map((ch) => document.getElementById(`chapter-${ch.id}`))
    const validEls = chapterEls.filter((el): el is HTMLElement => el !== null)
    if (validEls.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = validEls.indexOf(entry.target as HTMLElement)
            if (idx !== -1) setActiveChapterIdx(idx)
          }
        }
      },
      { threshold: 0.45 },
    )

    validEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  function pickNextFaultNode(excludeId?: string): string {
    const candidates = NETWORK_NODES.filter((n) => n.id !== excludeId)
    const idx = repairedCount % candidates.length
    return candidates[idx].id
  }

  function handleToggleMission() {
    if (missionActive) {
      setMissionActive(false)
      setFaultNodeId(null)
      setMissionFeedback(null)
      playPulseTone(soundEnabled, 'select')
      return
    }
    const nextFault = pickNextFaultNode(selectedNode.id)
    setMissionActive(true)
    setFaultNodeId(nextFault)
    const target = NETWORK_NODES.find((n) => n.id === nextFault)
    if (target) setSelectedNode(target)
    setMissionFeedback(
      'Satu node jaringan sedang gangguan. Klik titik merah pada Globe 3D atau tekan tombol Pulihkan Sinyal.',
    )
    playPulseTone(soundEnabled, 'alert')
  }

  function handleSelectNode(node: NodeProject) {
    setSelectedNode(node)
    if (missionActive && faultNodeId === node.id) {
      const nextCount = repairedCount + 1
      setRepairedCount(nextCount)
      const nextFault = pickNextFaultNode(node.id)
      setFaultNodeId(nextFault)
      setMissionFeedback(
        `Sinyal ${node.code} pulih! Sistem ini menangani: ${node.plainSummary} Node berikutnya butuh bantuanmu.`,
      )
      playPulseTone(soundEnabled, 'repair')
    } else {
      playPulseTone(soundEnabled, 'select')
    }
  }

  function handleRepairActiveFault() {
    if (!faultNodeId) return
    const target = NETWORK_NODES.find((n) => n.id === faultNodeId)
    if (target) handleSelectNode(target)
  }

  function handleFocusNodeFromArchive(node: NodeProject) {
    setSelectedNode(node)
    setActiveChapterIdx(0)
    playPulseTone(soundEnabled, 'select')
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const activeChapter = STORY_CHAPTERS[activeChapterIdx] || STORY_CHAPTERS[0]
  const faultNode = NETWORK_NODES.find((n) => n.id === faultNodeId) || null

  const sceneElement = webglSupported ? (
    <SceneErrorBoundary
      fallback={
        <FallbackUniverse
          nodes={NETWORK_NODES}
          selectedId={selectedNode.id}
          faultNodeId={faultNodeId}
          onSelectNode={handleSelectNode}
          reasonLabel="Fallback 2D aktif (WebGL error)"
        />
      }
    >
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center rounded-xl border border-space-border bg-space-panel font-mono text-xs text-space-cyan">
            Memuat Globe Jaringan 3D...
          </div>
        }
      >
        <NetworkUniverseCanvas
          nodes={NETWORK_NODES}
          selectedId={selectedNode.id}
          faultNodeId={faultNodeId}
          highlightDomain={activeChapter.highlightDomain}
          cameraTargetPos={activeChapter.cameraPosition}
          globeSpeed={activeChapter.globeSpeed}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onSelectNode={handleSelectNode}
        />
      </Suspense>
    </SceneErrorBoundary>
  ) : (
    <FallbackUniverse
      nodes={NETWORK_NODES}
      selectedId={selectedNode.id}
      faultNodeId={faultNodeId}
      onSelectNode={handleSelectNode}
      reasonLabel="Mode 2D ringan (WebGL tidak tersedia)"
    />
  )

  return (
    <div className="relative min-h-dvh bg-space-void text-space-text">
      <Navbar
        missionActive={missionActive}
        repairedCount={repairedCount}
        soundEnabled={soundEnabled}
        onToggleMission={handleToggleMission}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
      />

      {/* Desktop persistent 3D backdrop: open right half stays directly draggable and clickable */}
      {!isMobile && (
        <div
          aria-label="Kanvas Globe Jaringan 3D Interaktif"
          className="fixed inset-0 z-0 pt-16"
        >
          {sceneElement}
        </div>
      )}

      {/* Hero Section */}
      <section
        id="universe"
        className="pointer-events-none relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-10 pt-8 sm:px-6 lg:min-h-[88dvh] lg:justify-between lg:py-12"
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,520px)_1fr] lg:items-center">
          <div className="obsidian-surface-blur pointer-events-auto rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold text-space-cyan">
              {OWNER_PROFILE.education}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-space-text sm:text-4xl lg:text-5xl">
              Membangun Jaringan yang Andal dan AI yang Bisa Dipercaya.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-space-muted">
              {OWNER_PROFILE.introPlain}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleToggleMission}
                className="min-h-[44px] rounded-md bg-space-cyan px-5 text-sm font-bold text-space-void transition hover:opacity-90"
              >
                {missionActive ? 'Hentikan Misi' : 'Mulai Misi Jaringan 3D'}
              </button>
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center rounded-md border border-space-border bg-space-card px-5 text-sm font-semibold text-space-text transition hover:border-space-amberBright"
              >
                Lihat Daftar Proyek
              </a>
            </div>

            {missionActive && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border border-space-amberBright bg-space-void/90 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-space-amberBright">
                    MISI AKTIF | TERPULIHKAN: {repairedCount}
                  </span>
                  {faultNode && (
                    <button
                      type="button"
                      onClick={handleRepairActiveFault}
                      className="min-h-[44px] rounded bg-space-coral px-3.5 text-xs font-bold text-space-void transition hover:opacity-90"
                    >
                      Pulihkan {faultNode.code}
                    </button>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-space-text">{missionFeedback}</p>
              </div>
            )}
          </div>

          {/* Mobile/Tablet dedicated 3D stage so text never covers canvas */}
          {isMobile && (
            <div className="pointer-events-auto flex flex-col gap-3">
              <div className="h-[340px] w-full overflow-hidden rounded-2xl border border-space-border bg-space-panel sm:h-[400px]">
                {sceneElement}
              </div>
              <p className="text-center font-mono text-xs text-space-muted">
                Geser bola dunia 3D atau pilih titik node di bawah ini
              </p>
            </div>
          )}
        </div>

        {/* Active Node Inspector Bar + Quick Node Targets */}
        <div className="pointer-events-auto flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {NETWORK_NODES.map((node) => {
              const isSelected = selectedNode.id === node.id
              const isFault = faultNodeId === node.id
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectNode(node)}
                  className={`min-h-[44px] rounded-md border px-3 font-mono text-xs font-semibold transition ${
                    isFault
                      ? 'border-space-coral bg-space-card text-space-coral'
                      : isSelected
                        ? 'border-space-cyan bg-space-card text-space-cyan'
                        : 'border-space-border bg-space-panel/90 text-space-muted hover:text-space-text'
                  }`}
                >
                  {isFault ? `! ${node.code}` : node.code}
                </button>
              )
            })}
          </div>

          <div className="obsidian-surface-blur w-full rounded-xl p-4 lg:max-w-md">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="font-mono text-xs font-semibold text-space-cyan">
                  {selectedNode.code} / {selectedNode.domainLabel}
                </span>
                <h2 className="mt-0.5 truncate text-base font-bold text-space-text">
                  {selectedNode.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalNode(selectedNode)}
                className="min-h-[44px] shrink-0 rounded-md border border-space-border bg-space-card px-3 text-xs font-semibold text-space-amberBright hover:border-space-amberBright"
              >
                Detail Teknis
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-space-muted">
              {selectedNode.plainSummary}
            </p>
          </div>
        </div>
      </section>

      {/* Scroll-Driven 3D Storytelling Chapters */}
      <section
        id="story"
        aria-label="Cerita karya per bidang"
        className="pointer-events-none relative z-10 mx-auto flex max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:gap-20 lg:py-16"
      >
        {STORY_CHAPTERS.map((chapter, idx) => {
          const isCurrent = activeChapterIdx === idx
          return (
            <motion.article
              key={chapter.id}
              id={`chapter-${chapter.id}`}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4 }}
              className={`obsidian-surface-blur pointer-events-auto max-w-xl rounded-2xl p-6 transition ${
                isCurrent ? 'border-space-cyan' : 'border-space-border'
              }`}
            >
              <span className="font-mono text-xs font-semibold text-space-amberBright">
                {chapter.stepLabel}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-space-text">{chapter.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-space-muted sm:text-base">
                {chapter.subtitle}
              </p>
            </motion.article>
          )
        })}
      </section>

      {/* Clean Searchable Project & Profile Archive */}
      <ProjectArchiveSection
        onFocusNodeIn3D={handleFocusNodeFromArchive}
        onOpenTechModal={(node) => setModalNode(node)}
      />

      <footer className="relative z-20 border-t border-space-border bg-space-panel">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-space-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-mono">
            Mode visual: {webglSupported ? 'WebGL 3D Aktif' : 'Fallback 2D'} | Gerak:{' '}
            {reducedMotion ? 'Reduced Motion' : 'Normal'}
          </p>
          <a
            href="#universe"
            className="inline-flex min-h-[44px] items-center font-mono text-space-cyan hover:underline"
          >
            Kembali ke Atas
          </a>
        </div>
      </footer>

      <NodeInspectorModal node={modalNode} onClose={() => setModalNode(null)} />
    </div>
  )
}
