import { useEffect } from 'react'
import { NodeProject } from '../../data/portfolioData'

interface NodeInspectorModalProps {
  node: NodeProject | null
  onClose: () => void
}

export default function NodeInspectorModal({ node, onClose }: NodeInspectorModalProps) {
  useEffect(() => {
    if (!node) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [node, onClose])

  if (!node) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-node-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-space-void/80 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-xl border border-space-border bg-space-panel p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-space-border pb-3">
          <div>
            <span className="font-mono text-xs font-semibold text-space-cyan">
              {node.code} / {node.domainLabel}
            </span>
            <h3 id="modal-node-title" className="mt-1 text-xl font-bold text-space-text">
              {node.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-md border border-space-border bg-space-card px-3 font-mono text-xs font-semibold text-space-text hover:border-space-amberBright"
          >
            Tutup
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          <div>
            <h4 className="font-mono text-xs font-semibold text-space-amberBright">
              Penjelasan Singkat
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-space-text">{node.plainSummary}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold text-space-cyan">
              Implementasi Teknis
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-space-muted">{node.realImpact}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold text-space-muted">Teknologi</h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {node.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-space-border bg-space-card px-2.5 py-1 font-mono text-xs text-space-text"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold text-space-muted">
              Sumber Repositori ({node.folder})
            </h4>
            <ul className="mt-1.5 flex flex-col gap-1">
              {node.files.map((file) => (
                <li key={file} className="break-all font-mono text-xs text-space-cyan">
                  {file}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
