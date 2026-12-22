import { useState } from 'react'
import { NETWORK_NODES, NodeProject, OWNER_PROFILE } from '../../data/portfolioData'

interface ProjectArchiveSectionProps {
  onFocusNodeIn3D: (node: NodeProject) => void
  onOpenTechModal: (node: NodeProject) => void
}

const DOMAIN_FILTERS: { id: NodeProject['domain'] | 'all'; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'network', label: 'Jaringan' },
  { id: 'ai', label: 'AI & Riset' },
  { id: 'field', label: 'Lapangan & Web' },
  { id: 'data', label: 'Data & IoT' },
]

export default function ProjectArchiveSection({
  onFocusNodeIn3D,
  onOpenTechModal,
}: ProjectArchiveSectionProps) {
  const [query, setQuery] = useState('')
  const [domainFilter, setDomainFilter] = useState<NodeProject['domain'] | 'all'>('all')

  const filtered = NETWORK_NODES.filter((item) => {
    const matchesDomain = domainFilter === 'all' || item.domain === domainFilter
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.plainSummary.toLowerCase().includes(q) ||
      item.stack.some((s) => s.toLowerCase().includes(q))
    return matchesDomain && matchesQuery
  })

  return (
    <section
      id="projects"
      aria-label="Daftar proyek dan profil ringkas"
      className="pointer-events-auto relative z-20 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6"
    >
      <div className="obsidian-surface rounded-2xl p-5 sm:p-8">
        {/* Profil & Pengalaman */}
        <div className="flex flex-col gap-6 border-b border-space-border pb-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-space-cyan">PROFIL SINGKAT</p>
            <h2 className="mt-1 text-2xl font-bold text-space-text sm:text-3xl">
              {OWNER_PROFILE.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-space-amberBright">
              {OWNER_PROFILE.headline}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-space-muted">
              {OWNER_PROFILE.introPlain}
            </p>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-space-text">
              {OWNER_PROFILE.experienceSummary.map((exp) => (
                <li key={exp} className="leading-relaxed">
                  {exp}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border border-space-border bg-space-card p-4 lg:min-w-[290px]">
            <p className="font-mono text-xs text-space-muted">
              KONTAK (PLACEHOLDER DI src/data/portfolioData.ts)
            </p>
            {OWNER_PROFILE.contacts.map((c) => (
              <div key={c.label} className="flex items-center justify-between gap-3 text-xs">
                <span className="font-mono text-space-muted">{c.label}</span>
                {c.href ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-space-cyan underline-offset-4 hover:underline"
                  >
                    {c.value}
                  </a>
                ) : (
                  <span className="font-mono text-space-text">{c.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Filter & Search */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <label htmlFor="archive-search" className="sr-only">
              Cari proyek atau teknologi
            </label>
            <input
              id="archive-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari proyek atau kata kunci (mis. Telegram, AI, Telkom, Python)..."
              className="min-h-[44px] w-full rounded-md border border-space-border bg-space-void px-3.5 text-sm text-space-text placeholder:text-space-muted"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DOMAIN_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setDomainFilter(f.id)}
                className={`min-h-[44px] rounded-md border px-3 text-xs font-semibold transition ${
                  domainFilter === f.id
                    ? 'border-space-cyan bg-space-card text-space-cyan'
                    : 'border-space-border bg-space-void text-space-muted hover:text-space-text'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Daftar Proyek */}
        {filtered.length === 0 ? (
          <div className="mt-6 flex flex-col items-start gap-3 rounded-xl border border-space-border bg-space-card p-6">
            <p className="text-base font-semibold text-space-text">
              Tidak ada proyek yang cocok dengan pencarian &ldquo;{query}&rdquo;.
            </p>
            <p className="text-sm text-space-muted">
              Coba kata kunci lain atau reset filter untuk melihat seluruh karya.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setDomainFilter('all')
              }}
              className="min-h-[44px] rounded-md bg-space-cyan px-4 text-sm font-semibold text-space-void"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-space-border bg-space-card p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-space-cyan">
                      {item.code} / {item.domainLabel}
                    </span>
                    <span className="font-mono text-[11px] text-space-muted">{item.folder}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-space-text">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-space-muted">
                    {item.plainSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-space-border pt-3">
                  <button
                    type="button"
                    onClick={() => onFocusNodeIn3D(item)}
                    className="min-h-[44px] rounded-md border border-space-cyan bg-space-void px-3.5 text-xs font-semibold text-space-cyan transition hover:bg-space-cyan hover:text-space-void"
                  >
                    Sorot di Globe 3D
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenTechModal(item)}
                    className="min-h-[44px] rounded-md border border-space-border bg-space-panel px-3.5 text-xs font-semibold text-space-text transition hover:border-space-amberBright"
                  >
                    Detail Teknis
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
