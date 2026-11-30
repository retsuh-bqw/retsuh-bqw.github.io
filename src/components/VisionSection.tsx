import { ArrowUpRight, Compass, Layers } from 'lucide-react'
import { RESEARCH_VISION } from '../data/profile'

export function VisionSection() {
  return (
    <section
      id="vision"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-16 md:py-20"
    >
      <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
        03 / {RESEARCH_VISION.eyebrow}
      </p>
      <h2 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
        {RESEARCH_VISION.title}
      </h2>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
        {RESEARCH_VISION.thesis}
      </p>

      {/* Empirical Foundation: High-level ByteDance Seed / Human-Robot Co-training */}
      <div className="mt-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
          <Layers className="h-3.5 w-3.5" />
          <span>{RESEARCH_VISION.egonomyHighlight.label}</span>
        </div>
        <h3 className="mt-2 text-base font-semibold text-[var(--ink-primary)]">
          {RESEARCH_VISION.egonomyHighlight.title}
        </h3>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {RESEARCH_VISION.egonomyHighlight.summary}
        </p>

        {/* Data Scale Progression Bar (compact schematic) */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-3">
          {[
            {
              stage: 'Robot Teleoperation',
              scale: '~3K hrs',
              note: 'AgiBot World · Exact kinematics',
              width: '28%',
            },
            {
              stage: 'Egocentric Human Pipelines',
              scale: '100K+ hrs',
              note: 'ByteDance Seed · Scaling & transfer laws',
              width: '68%',
            },
            {
              stage: 'Whole-Body Scaling Horizon',
              scale: '1M+ hrs',
              note: 'Human video as internet corpus for humanoids',
              width: '100%',
            },
          ].map((step) => (
            <div key={step.stage} className="space-y-1.5">
              <div className="flex items-baseline justify-between font-mono-tech text-[11px]">
                <span className="font-medium text-[var(--ink-primary)]">{step.stage}</span>
                <span className="font-semibold text-[var(--accent)]">{step.scale}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--accent)]"
                  style={{ width: step.width, opacity: step.width === '100%' ? 1 : 0.65 }}
                />
              </div>
              <p className="text-[11px] text-[var(--ink-muted)]">{step.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Three Scientific Questions Grid */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {RESEARCH_VISION.questions.map((q) => (
          <div
            key={q.index}
            className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
          >
            <div>
              <span className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                Q{q.index}
              </span>
              <h3 className="mt-2 text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                {q.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {q.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quiet Motto Banner */}
      <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink-primary)]">
          <Compass className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          <span>“{RESEARCH_VISION.motto}”</span>
        </div>
        <a
          href="mailto:qingwen.bu@connect.hku.hk"
          className="inline-flex shrink-0 items-center gap-1 font-mono-tech text-xs font-medium text-[var(--accent)] hover:underline"
        >
          Open to research collaborations
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  )
}
