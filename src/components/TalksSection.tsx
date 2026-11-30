import { ArrowUpRight, FileText, Play } from 'lucide-react'
import { TALKS, type TalkItem } from '../data/profile'

interface TalksSectionProps {
  onJumpToPublication: (pubId: string) => void
}

function getPlatformBadgeClass(platform: TalkItem['platform']): string {
  switch (platform) {
    case 'YouTube':
      return 'border-rose-300/80 text-rose-700 bg-rose-50/90 dark:border-rose-900/70 dark:text-rose-300 dark:bg-rose-950/40'
    case 'Bilibili':
      return 'border-sky-300/80 text-sky-700 bg-sky-50/90 dark:border-sky-800/80 dark:text-sky-300 dark:bg-sky-950/50'
    case 'BAAI Live':
      return 'border-blue-300/80 text-blue-700 bg-blue-50/90 dark:border-blue-800/80 dark:text-blue-300 dark:bg-blue-950/50'
    case 'Underline':
      return 'border-teal-300/80 text-teal-700 bg-teal-50/90 dark:border-teal-800/80 dark:text-teal-300 dark:bg-teal-950/50'
  }
}

export function TalksSection({ onJumpToPublication }: TalksSectionProps) {
  return (
    <section
      id="talks"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-16 md:py-20"
    >
      <div>
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          04 / Talks &amp; Videos
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          Selected Talks &amp; Presentations
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          Public conference presentations and invited technical talks on Vision-Language-Action
          models, latent actions, and closed-loop robotic manipulation.
        </p>
      </div>

      <div className="mt-8 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {TALKS.map((talk) => (
          <article
            key={talk.id}
            className="grid grid-cols-1 gap-3 px-5 py-4.5 transition-colors hover:bg-[var(--bg-subtle)]/40 md:grid-cols-12 md:items-start md:gap-5"
          >
            {/* Date & Platform Column */}
            <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:flex-col md:items-start md:gap-1.5">
              <span className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
                {talk.date}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono-tech text-[10px] font-medium ${getPlatformBadgeClass(talk.platform)}`}
                >
                  {talk.platform}
                </span>
                {talk.duration && (
                  <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                    {talk.duration}
                  </span>
                )}
              </div>
            </div>

            {/* Content Column */}
            <div className="min-w-0 md:col-span-6">
              <h3 className="text-[15px] font-semibold leading-snug text-[var(--ink-primary)]">
                <a
                  href={talk.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {talk.title}
                </a>
              </h3>
              {talk.nativeTitle && (
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{talk.nativeTitle}</p>
              )}
              <p className="mt-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                {talk.venue}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {talk.summary}
              </p>
            </div>

            {/* Actions Column */}
            <div className="flex shrink-0 flex-wrap items-center gap-1.5 md:col-span-3 md:justify-end">
              <a
                href={talk.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--ink-primary)] px-3 py-1.5 font-mono-tech text-[11px] font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
              >
                <Play className="h-3 w-3 fill-current" />
                Watch
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>

              {talk.eventUrl && (
                <a
                  href={talk.eventUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  Event
                  <ArrowUpRight className="h-2.5 w-2.5" />
                </a>
              )}

              {talk.publicationId && (
                <button
                  type="button"
                  onClick={() => onJumpToPublication(talk.publicationId!)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <FileText className="h-3 w-3 text-[var(--accent)]" />
                  Paper
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
