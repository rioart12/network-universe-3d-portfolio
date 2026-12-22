import { NodeProject } from '../../data/portfolioData'

interface FallbackUniverseProps {
  nodes: NodeProject[]
  selectedId: string
  faultNodeId: string | null
  onSelectNode: (node: NodeProject) => void
  reasonLabel: string
}

export default function FallbackUniverse({
  nodes,
  selectedId,
  faultNodeId,
  onSelectNode,
  reasonLabel,
}: FallbackUniverseProps) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-space-border bg-space-panel p-4">
      <p className="mb-2 font-mono text-xs text-space-muted">{reasonLabel}</p>
      <svg
        viewBox="0 0 360 280"
        className="h-auto w-full max-w-[360px]"
        role="img"
        aria-label="Peta jaringan 2D interaktif"
      >
        <circle cx="180" cy="140" r="88" fill="#0F1522" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1.5" />
        <ellipse cx="180" cy="140" rx="88" ry="34" fill="none" stroke="#68778D" strokeDasharray="4 4" />
        <ellipse cx="180" cy="140" rx="34" ry="88" fill="none" stroke="#68778D" strokeDasharray="4 4" />

        {nodes.map((node, index) => {
          const angle = (index / nodes.length) * Math.PI * 2 - Math.PI / 2
          const cx = 180 + Math.cos(angle) * 108
          const cy = 140 + Math.sin(angle) * 96
          const isFault = faultNodeId === node.id
          const isSelected = selectedId === node.id
          const color = isFault ? '#FB7185' : node.accent === 'amber' ? '#FBBF24' : '#22D3EE'

          return (
            <g
              key={node.id}
              onClick={() => onSelectNode(node)}
              role="button"
              tabIndex={0}
              aria-label={`${node.title}${isFault ? ' (GANGGUAN)' : ''}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelectNode(node)
                }
              }}
              className="cursor-pointer"
            >
              <line
                x1="180"
                y1="140"
                x2={cx}
                y2={cy}
                stroke={color}
                strokeOpacity={isSelected || isFault ? 0.9 : 0.35}
                strokeWidth={isSelected || isFault ? 2 : 1}
              />
              <circle
                cx={cx}
                cy={cy}
                r={isSelected || isFault ? 11 : 8}
                fill="#070B12"
                stroke={color}
                strokeWidth={isSelected ? 3 : 2}
              />
              <text
                x={cx}
                y={cy + 20}
                textAnchor="middle"
                fill="#F1F5F9"
                fontSize="8.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.code}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
