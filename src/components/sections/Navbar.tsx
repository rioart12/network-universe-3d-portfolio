import { useEffect, useState } from 'react'
import { OWNER_PROFILE } from '../../data/portfolioData'

interface NavbarProps {
  missionActive: boolean
  repairedCount: number
  soundEnabled: boolean
  onToggleMission: () => void
  onToggleSound: () => void
}

export default function Navbar({
  missionActive,
  repairedCount,
  soundEnabled,
  onToggleMission,
  onToggleSound,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-space-border bg-space-panel/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a
          href="#universe"
          className="flex min-h-[44px] items-center gap-2.5 rounded-md px-1 text-space-text"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded border border-space-cyan bg-space-void font-mono text-xs font-bold text-space-cyan"
          >
            3D
          </span>
          <span className="truncate text-sm font-bold sm:text-base">{OWNER_PROFILE.name}</span>
        </a>

        {/* Desktop nav links */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-2 md:flex">
          <a
            href="#universe"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-space-muted transition hover:text-space-text"
          >
            Globe 3D
          </a>
          <a
            href="#story"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-space-muted transition hover:text-space-text"
          >
            Cerita Karya
          </a>
          <a
            href="#projects"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm text-space-muted transition hover:text-space-text"
          >
            Daftar Proyek
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMission}
            aria-pressed={missionActive}
            className={`min-h-[44px] rounded-md px-3.5 text-xs font-semibold transition sm:text-sm ${
              missionActive
                ? 'bg-space-amber text-space-void hover:bg-space-amberBright'
                : 'border border-space-cyan bg-space-card text-space-cyan hover:bg-space-cyan hover:text-space-void'
            }`}
          >
            {missionActive ? `Misi Aktif (${repairedCount})` : 'Mainkan Misi 3D'}
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className="hidden min-h-[44px] rounded-md border border-space-border bg-space-card px-3 font-mono text-xs text-space-text transition hover:border-space-cyan sm:inline-flex sm:items-center"
          >
            {soundEnabled ? 'SFX: ON' : 'SFX: OFF'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Buka menu navigasi"
            className="inline-flex min-h-[44px] items-center rounded-md border border-space-border bg-space-card px-3 text-xs font-semibold text-space-text md:hidden"
          >
            Menu
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-space-border bg-space-panel px-4 py-3 md:hidden">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            <a
              href="#universe"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded px-3 text-sm text-space-text hover:bg-space-card"
            >
              Globe 3D
            </a>
            <a
              href="#story"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded px-3 text-sm text-space-text hover:bg-space-card"
            >
              Cerita Karya
            </a>
            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded px-3 text-sm text-space-text hover:bg-space-card"
            >
              Daftar Proyek
            </a>
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              className="flex min-h-[44px] items-center justify-between rounded px-3 font-mono text-xs text-space-muted hover:bg-space-card"
            >
              <span>Efek Suara</span>
              <span className="text-space-cyan">{soundEnabled ? 'ON' : 'OFF'}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
