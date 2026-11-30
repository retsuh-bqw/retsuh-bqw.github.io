import { useMemo, useState } from 'react'
import { ArrowDownRight, ExternalLink } from 'lucide-react'
import {
  GRAPH_EDGES,
  GRAPH_NODES,
  PILLAR_META,
  type GraphNode,
  type GraphPillarId,
} from '../data/profile'

interface ResearchRouteProps {
  onJumpToPublication: (pubId: string) => void
}

function getLineageSet(nodeId: string): { nodes: Set<string>; edges: Set<string> } {
  const nodes = new Set<string>([nodeId])
  const edges = new Set<string>()

  // Traverse upstream (ancestors)
  const upQueue = [nodeId]
  while (upQueue.length > 0) {
    const curr = upQueue.shift()!
    for (const edge of GRAPH_EDGES) {
      if (edge.to === curr) {
        edges.add(`${edge.from}->${edge.to}`)
        if (!nodes.has(edge.from)) {
          nodes.add(edge.from)
          upQueue.push(edge.from)
        }
      }
    }
  }

  // Traverse downstream (descendants)
  const downQueue = [nodeId]
  while (downQueue.length > 0) {
    const curr = downQueue.shift()!
    for (const edge of GRAPH_EDGES) {
      if (edge.from === curr) {
        edges.add(`${edge.from}->${edge.to}`)
        if (!nodes.has(edge.to)) {
          nodes.add(edge.to)
          downQueue.push(edge.to)
        }
      }
    }
  }

  return { nodes, edges }
}

function buildEdgePath(from: GraphNode, to: GraphNode): string {
  const dx = to.x - from.x
  const cp1x = from.x + dx * 0.48
  const cp2x = to.x - dx * 0.48
  return `M ${from.x} ${from.y} C ${cp1x} ${from.y}, ${cp2x} ${to.y}, ${to.x} ${to.y}`
}

const NODE_W = 166
const NODE_H = 54

export function ResearchRoute({ onJumpToPublication }: ResearchRouteProps) {
  const [activePillar, setActivePillar] = useState<'all' | 'data' | 'model' | 'control'>('all')
  const [selectedNodeId, setSelectedNodeId] = useState<string>('univla')
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)
  const [traceSelected, setTraceSelected] = useState<boolean>(false)

  const nodeMap = useMemo(() => {
    const map = new Map<string, GraphNode>()
    for (const n of GRAPH_NODES) map.set(n.id, n)
    return map
  }, [])

  const focusNodeId = hoveredNodeId ?? (traceSelected ? selectedNodeId : null)

  const lineage = useMemo(() => {
    if (!focusNodeId) return null
    return getLineageSet(focusNodeId)
  }, [focusNodeId])

  const selectedNode = nodeMap.get(selectedNodeId) ?? GRAPH_NODES[0]

  const isNodeHighlighted = (node: GraphNode): boolean => {
    if (lineage) return lineage.nodes.has(node.id)
    if (activePillar !== 'all') {
      return (
        node.pillar === activePillar ||
        node.pillar === 'origin' ||
        node.pillar === 'vision'
      )
    }
    return true
  }

  const isEdgeHighlighted = (fromId: string, toId: string): boolean => {
    if (lineage) return lineage.edges.has(`${fromId}->${toId}`)
    if (activePillar !== 'all') {
      const f = nodeMap.get(fromId)
      const t = nodeMap.get(toId)
      if (!f || !t) return false
      return (
        (f.pillar === activePillar || f.pillar === 'origin') &&
        (t.pillar === activePillar || t.pillar === 'vision')
      )
    }
    return true
  }

  const getPillarStroke = (pillar: GraphPillarId): string => {
    return PILLAR_META[pillar].colorVar
  }

  return (
    <section
      id="research-route"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-16 md:py-20"
    >
      {/* Header Row */}
      <div>
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          01 / Research Route
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          One Thread, Three Pillars
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          From passive visual perception to tabletop manipulation to whole-body humanoid control
          — trace how each work bridges{' '}
          <strong className="font-medium text-[var(--ink-primary)]">Data</strong>,{' '}
          <strong className="font-medium text-[var(--ink-primary)]">Model</strong>, and{' '}
          <strong className="font-medium text-[var(--ink-primary)]">Control</strong>.
        </p>
      </div>

      <div className="mt-7 space-y-4">
        {/* Pillar Filter & Interaction Hint */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'All Tracks' },
                { id: 'data', label: 'A · Data' },
                { id: 'model', label: 'B · Model' },
                { id: 'control', label: 'C · Control' },
              ] as const
            ).map((tab) => {
              const active = activePillar === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActivePillar(tab.id)
                    setTraceSelected(false)
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono-tech text-[11px] font-medium transition-all ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTraceSelected((v) => !v)}
              className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                traceSelected
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {traceSelected ? '● Tracing Selected Lineage' : '○ Lock Lineage Trace'}
            </button>
            <span className="hidden font-mono-tech text-[11px] text-[var(--ink-muted)] sm:inline">
              Hover to trace · Click to inspect
            </span>
          </div>
        </div>

        {/* Interactive SVG Graph Container */}
        <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="swiss-grid-bg min-w-[820px] p-3 sm:p-5">
            <svg
              viewBox="0 0 1044 404"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive Research Lineage Graph across Data, Model, and Control pillars"
            >
              <defs>
                <marker
                  id="arrow-active"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--accent)" />
                </marker>
              </defs>

              {/* Subtle Year Column Guides */}
              {[
                { x: 96, label: '2023 · ORIGINS' },
                { x: 298, label: '2024 · FOUNDATIONS' },
                { x: 526, label: '2025 · UNIFICATION' },
                { x: 754, label: '2026 · WHOLE-BODY' },
                { x: 948, label: 'NEXT HORIZON' },
              ].map((col) => (
                <g key={col.label}>
                  <line
                    x1={col.x}
                    y1={28}
                    x2={col.x}
                    y2={382}
                    stroke="var(--border-hairline)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={col.x}
                    y={16}
                    textAnchor="middle"
                    className="font-mono-tech"
                    fontSize="9.5"
                    fontWeight="500"
                    letterSpacing="0.08em"
                    fill="var(--ink-muted)"
                  >
                    {col.label}
                  </text>
                </g>
              ))}

              {/* Pillar Swimlane Labels */}
              {[
                { y: 40, label: 'PILLAR A · DATA', color: 'var(--pillar-data)' },
                { y: 160, label: 'PILLAR B · MODEL', color: 'var(--pillar-model)' },
                { y: 280, label: 'PILLAR C · CONTROL', color: 'var(--pillar-control)' },
              ].map((lane) => (
                <text
                  key={lane.label}
                  x={216}
                  y={lane.y}
                  className="font-mono-tech"
                  fontSize="9.5"
                  fontWeight="600"
                  letterSpacing="0.1em"
                  fill={lane.color}
                  opacity={
                    activePillar === 'all' ||
                    lane.label.toLowerCase().includes(activePillar)
                      ? 0.9
                      : 0.25
                  }
                >
                  {lane.label}
                </text>
              ))}

              {/* Edges */}
              {GRAPH_EDGES.map((edge) => {
                const fromNode = nodeMap.get(edge.from)
                const toNode = nodeMap.get(edge.to)
                if (!fromNode || !toNode) return null

                const fromW = fromNode.id === 'vision' ? 156 : NODE_W
                const toW = toNode.id === 'vision' ? 156 : NODE_W
                const startX = fromNode.x + fromW / 2 - 4
                const endX = toNode.x - toW / 2 + 4
                const path = buildEdgePath(
                  { ...fromNode, x: startX },
                  { ...toNode, x: endX }
                )
                const highlighted = isEdgeHighlighted(edge.from, edge.to)
                const isActivelyTraced = Boolean(lineage && highlighted)

                return (
                  <g key={`${edge.from}->${edge.to}`}>
                    <path
                      d={path}
                      fill="none"
                      stroke={
                        isActivelyTraced
                          ? getPillarStroke(toNode.pillar)
                          : highlighted
                            ? 'var(--border-strong)'
                            : 'var(--border-hairline)'
                      }
                      strokeWidth={isActivelyTraced ? 2.2 : edge.kind === 'cross' ? 1.2 : 1.5}
                      strokeDasharray={
                        edge.kind === 'future'
                          ? '4 4'
                          : edge.kind === 'cross' && !isActivelyTraced
                            ? '3 4'
                            : undefined
                      }
                      opacity={isActivelyTraced ? 0.95 : highlighted ? 0.72 : 0.16}
                      className={
                        isActivelyTraced
                          ? 'edge-flow transition-opacity duration-200'
                          : 'transition-opacity duration-200'
                      }
                      markerEnd={isActivelyTraced ? 'url(#arrow-active)' : undefined}
                    />
                  </g>
                )
              })}

              {/* Nodes */}
              {GRAPH_NODES.map((node) => {
                const highlighted = isNodeHighlighted(node)
                const isSelected = node.id === selectedNodeId
                const isHovered = node.id === hoveredNodeId
                const color = getPillarStroke(node.pillar)
                const width = node.id === 'vision' ? 156 : NODE_W
                const x = node.x - width / 2
                const y = node.y - NODE_H / 2

                return (
                  <g
                    key={node.id}
                    transform={`translate(${x}, ${y})`}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer transition-opacity duration-200"
                    style={{ opacity: highlighted ? 1 : 0.2 }}
                  >
                    {(isSelected || isHovered) && (
                      <rect
                        x={-4}
                        y={-4}
                        width={width + 8}
                        height={NODE_H + 8}
                        rx={12}
                        fill="none"
                        stroke={color}
                        strokeWidth={1.5}
                        opacity={isSelected ? 0.5 : 0.35}
                        className={isSelected ? 'node-pulse' : ''}
                      />
                    )}

                    <rect
                      width={width}
                      height={NODE_H}
                      rx={9}
                      fill="var(--bg-surface)"
                      stroke={isSelected || isHovered ? color : 'var(--border-strong)'}
                      strokeWidth={isSelected ? 1.8 : 1.15}
                      strokeDasharray={node.isMilestone ? '4 2.5' : undefined}
                    />

                    <rect
                      x={0}
                      y={8}
                      width={3.5}
                      height={NODE_H - 16}
                      rx={1.75}
                      fill={color}
                    />

                    <text
                      x={14}
                      y={23}
                      fontSize="12"
                      fontWeight="600"
                      fill="var(--ink-primary)"
                    >
                      {node.label}
                    </text>

                    <text
                      x={14}
                      y={40}
                      className="font-mono-tech"
                      fontSize="9.2"
                      fill="var(--ink-muted)"
                    >
                      {node.sublabel}
                    </text>

                    <circle
                      cx={width - 11}
                      cy={13}
                      r={2.8}
                      fill={color}
                      opacity={isSelected || isHovered ? 1 : 0.45}
                    />
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Active Node Inspector Bar */}
          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 px-5 py-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider ${PILLAR_META[selectedNode.pillar].badgeClass}`}
                  >
                    {PILLAR_META[selectedNode.pillar].short}
                  </span>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {selectedNode.label}
                  </h3>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {selectedNode.sublabel} · {selectedNode.role}
                  </span>
                </div>
                <p className="max-w-3xl text-sm text-[var(--ink-secondary)]">
                  <span className="font-medium text-[var(--ink-primary)]">Problem &amp; Idea:</span>{' '}
                  {selectedNode.thesis}
                </p>
                <p className="max-w-3xl text-sm text-[var(--ink-secondary)]">
                  <span className="font-medium text-[var(--ink-primary)]">Takeaway:</span>{' '}
                  {selectedNode.takeaway}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-end">
                {selectedNode.metrics && (
                  <span className="font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]">
                    {selectedNode.metrics}
                  </span>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  {selectedNode.links?.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    >
                      {link.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                  {selectedNode.publicationId && (
                    <button
                      type="button"
                      onClick={() => onJumpToPublication(selectedNode.publicationId!)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[var(--accent)] px-3 py-1 font-mono-tech text-[11px] font-medium text-white transition-opacity hover:opacity-90"
                    >
                      Jump to Paper
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three Pillars Compact Legend Cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {(['data', 'model', 'control'] as const).map((pillarKey, idx) => {
            const p = PILLAR_META[pillarKey]
            const isSelectedPillar = activePillar === pillarKey
            return (
              <button
                key={pillarKey}
                type="button"
                onClick={() =>
                  setActivePillar((prev) => (prev === pillarKey ? 'all' : pillarKey))
                }
                className={`group cursor-pointer rounded-xl border p-4 text-left transition-all ${
                  isSelectedPillar
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Pillar 0{idx + 1}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: p.colorVar }}
                  />
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {p.name}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {p.conclusion}
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
