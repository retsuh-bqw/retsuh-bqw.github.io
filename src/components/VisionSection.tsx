import { ArrowLeftRight, ArrowUpRight, BookOpen, Compass, Cpu, Layers, Sparkles } from 'lucide-react'
import { RESEARCH_VISION } from '../data/profile'

export function VisionSection() {
  const { agenticDualSystem, archonBlog } = RESEARCH_VISION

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

      {/* Agentic Dual-System Block: System 2 (Agent) <-> Omni-Modal System 1 */}
      <div className="mt-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{agenticDualSystem.label}</span>
        </div>
        <h3 className="mt-2 text-base font-semibold text-[var(--ink-primary)]">
          {agenticDualSystem.title}
        </h3>
        <p className="mt-1.5 max-w-4xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {agenticDualSystem.summary}
        </p>

        <div className="mt-5 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-11">
          {/* System 2 Card */}
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 p-4 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-indigo-300/80 bg-indigo-50/90 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-indigo-700 dark:border-indigo-800/80 dark:bg-indigo-950/50 dark:text-indigo-300">
                  {agenticDualSystem.system2.tag}
                </span>
                <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                  {agenticDualSystem.system2.cadence}
                </span>
              </div>
              <h4 className="mt-2.5 text-sm font-semibold text-[var(--ink-primary)]">
                {agenticDualSystem.system2.title}
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {agenticDualSystem.system2.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bidirectional Interface Bridge */}
          <div className="flex flex-row items-center justify-center gap-2 py-1 lg:col-span-1 lg:flex-col">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]">
              <ArrowLeftRight className="h-3.5 w-3.5 lg:rotate-0" />
            </div>
            <span className="text-center font-mono-tech text-[9.5px] uppercase leading-tight tracking-wider text-[var(--ink-muted)]">
              Omni-Modal
              <br className="hidden lg:inline" /> Interface
            </span>
          </div>

          {/* System 1 Card */}
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 p-4 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-teal-300/80 bg-teal-50/90 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-teal-700 dark:border-teal-800/80 dark:bg-teal-950/50 dark:text-teal-300">
                  {agenticDualSystem.system1.tag}
                </span>
                <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                  {agenticDualSystem.system1.cadence}
                </span>
              </div>
              <h4 className="mt-2.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                <Cpu className="h-3.5 w-3.5 shrink-0 text-[var(--pillar-control)]" />
                <span>{agenticDualSystem.system1.title}</span>
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {agenticDualSystem.system1.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Technical Blog: Archon Robotics — Experience, Engineered */}
      <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{archonBlog.label}</span>
            </div>
            <h3 className="mt-2 text-base font-semibold leading-snug text-[var(--ink-primary)]">
              <a
                href={archonBlog.url}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--accent)]"
              >
                {archonBlog.title}
              </a>
            </h3>
          </div>

          <a
            href={archonBlog.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md bg-[var(--ink-primary)] px-3 py-1.5 font-mono-tech text-[11px] font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
          >
            Read Blog
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {archonBlog.summary}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-4">
          {archonBlog.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 px-3 py-2.5"
            >
              <div className="font-mono-tech text-sm font-semibold text-[var(--ink-primary)]">
                {stat.value}
              </div>
              <div className="mt-0.5 font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Empirical Foundation: High-level ByteDance Seed / Human-Robot Co-training */}
      <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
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

      {/* Four Scientific Questions Grid */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
