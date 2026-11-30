import { useState } from 'react'
import { ArrowUpRight, Award, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react'
import { ACADEMIC_SERVICE, EXPERIENCES, HONORS } from '../data/profile'

interface ExperienceAndServiceProps {
  dark: boolean
}

export function ExperienceAndService({ dark }: ExperienceAndServiceProps) {
  const [filter, setFilter] = useState<'all' | 'work' | 'education'>('all')

  const items = EXPERIENCES.filter((item) => {
    if (filter === 'all') return true
    return item.category === filter
  })

  return (
    <>
      <section
        id="experience"
        className="scroll-mt-24 border-t border-[var(--border-hairline)] py-16 md:py-20"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              05 / Trajectory
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Experience &amp; Education
            </h2>
          </div>

          <div className="inline-flex self-start rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 sm:self-auto">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'work', label: 'Research & Industry' },
                { id: 'education', label: 'Education' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-all ${
                  filter === tab.id
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs ring-1 ring-[var(--border-hairline)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hairline Swiss Timeline */}
        <div className="mt-8 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-2 px-5 py-4.5 transition-colors hover:bg-[var(--bg-subtle)]/40 md:grid-cols-12 md:gap-6"
            >
              <div className="flex items-center gap-2 md:col-span-3 md:flex-col md:items-start md:gap-1">
                <span className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
                  {item.period}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                  {item.category === 'work' ? (
                    <Briefcase className="h-3 w-3 text-[var(--accent)]" />
                  ) : (
                    <GraduationCap className="h-3 w-3 text-[var(--accent)]" />
                  )}
                  {item.location}
                </span>
              </div>

              <div className="flex items-start gap-3.5 md:col-span-9">
                <div
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--border-hairline)] p-1.5 shadow-2xs ${
                    dark && item.logoDark ? 'bg-black' : 'bg-white'
                  }`}
                >
                  <img
                    src={dark && item.logoDark ? item.logoDark : item.logo}
                    alt={`${item.org} logo`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[var(--ink-primary)]">
                      {item.org}
                    </h3>
                    <span className="text-xs font-medium text-[var(--ink-secondary)]">
                      {item.role}
                    </span>
                  </div>

                  {item.advisor && (
                    <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {item.advisor}
                    </p>
                  )}

                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {item.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>

                  {((item.tags && item.tags.length > 0) ||
                    (item.links && item.links.length > 0)) && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      {item.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                      {item.links?.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent)] transition-opacity hover:opacity-85"
                        >
                          {link.label}
                          <ArrowUpRight className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Services & Honors */}
      <section
        id="service"
        className="scroll-mt-24 border-t border-[var(--border-hairline)] py-16 md:py-20"
      >
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          06 / Service &amp; Honors
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Reviewer / Program Committee */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:col-span-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
              <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
              Reviewer &amp; Program Committee
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              Active peer reviewer across top-tier computer vision, machine learning, and robotics
              conferences and journals.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {ACADEMIC_SERVICE.map((venue) => (
                <span
                  key={venue}
                  className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)]"
                >
                  {venue}
                </span>
              ))}
            </div>
          </div>

          {/* Selected Honors */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
              <Award className="h-4 w-4 text-[var(--accent)]" />
              Selected Awards &amp; Honors
            </div>
            <div className="mt-3 divide-y divide-[var(--border-hairline)]">
              {HONORS.map((honor) => (
                <div
                  key={honor.title}
                  className="flex flex-col justify-between gap-1 py-2.5 first:pt-1 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <div>
                    <div className="text-xs font-semibold text-[var(--ink-primary)]">
                      {honor.title}
                    </div>
                    <div className="text-[11px] text-[var(--ink-muted)]">{honor.detail}</div>
                  </div>
                  <span className="shrink-0 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {honor.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
