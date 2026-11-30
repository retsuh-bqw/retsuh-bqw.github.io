import { useState } from 'react'
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  Maximize2,
  Play,
  Quote,
  Sparkles,
  X,
} from 'lucide-react'
import {
  PILLAR_META,
  PUBLICATIONS,
  type PillarId,
  type Publication,
} from '../data/profile'

export type PubFilter = 'all' | 'flagship' | PillarId

interface PublicationsProps {
  activeFilter: PubFilter
  onFilterChange: (filter: PubFilter) => void
  highlightedPubId: string | null
}

function renderAuthors(authors: string[]) {
  return authors.map((author, idx) => {
    const isMe = author.toLowerCase().includes('qingwen bu')
    return (
      <span key={`${author}-${idx}`}>
        {idx > 0 && ', '}
        <span
          className={
            isMe
              ? 'font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent)]/50 underline-offset-3'
              : 'text-[var(--ink-secondary)]'
          }
        >
          {author}
        </span>
      </span>
    )
  })
}

export function Publications({
  activeFilter,
  onFilterChange,
  highlightedPubId,
}: PublicationsProps) {
  const [copiedBibId, setCopiedBibId] = useState<string | null>(null)
  const [expandedBibId, setExpandedBibId] = useState<string | null>(null)
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null)

  const handleCopyBib = async (pub: Publication) => {
    try {
      await navigator.clipboard.writeText(pub.bibtex)
      setCopiedBibId(pub.id)
      window.setTimeout(() => setCopiedBibId((curr) => (curr === pub.id ? null : curr)), 1800)
    } catch {
      setExpandedBibId((curr) => (curr === pub.id ? null : pub.id))
    }
  }

  const filtered = PUBLICATIONS.filter((pub) => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'flagship') return pub.flagship
    return pub.pillar === activeFilter
  })

  const flagshipList = filtered.filter((p) => p.flagship)
  const compactList = filtered.filter((p) => !p.flagship)

  const counts = {
    all: PUBLICATIONS.length,
    flagship: PUBLICATIONS.filter((p) => p.flagship).length,
    data: PUBLICATIONS.filter((p) => p.pillar === 'data').length,
    model: PUBLICATIONS.filter((p) => p.pillar === 'model').length,
    control: PUBLICATIONS.filter((p) => p.pillar === 'control').length,
    earlier: PUBLICATIONS.filter((p) => p.pillar === 'earlier').length,
  }

  const filterTabs: { id: PubFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'flagship', label: 'Flagship', count: counts.flagship },
    { id: 'data', label: 'Data', count: counts.data },
    { id: 'model', label: 'Model', count: counts.model },
    { id: 'control', label: 'Control', count: counts.control },
    { id: 'earlier', label: 'Earlier / Cross-Domain', count: counts.earlier },
  ]

  const getPillarStyle = (pillar: PillarId) => {
    if (pillar === 'earlier') return PILLAR_META.origin.badgeClass
    return PILLAR_META[pillar].badgeClass
  }

  const getPillarLabel = (pillar: PillarId) => {
    if (pillar === 'earlier') return 'Earlier'
    return PILLAR_META[pillar].short
  }

  return (
    <section
      id="publications"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-16 md:py-20"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            02 / Publications
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Selected Works
          </h2>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
              * equal contribution · † corresponding author
            </span>
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {filterTabs.map((tab) => {
            const active = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono-tech text-[11px] font-medium transition-all ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={active ? 'opacity-80' : 'text-[var(--ink-muted)]'}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Flagship Publication Cards */}
      {flagshipList.length > 0 && (
        <div className="mt-8 space-y-5">
          {flagshipList.map((pub) => {
            const currentImg = pub.teaserImage
            const isHighlighted = highlightedPubId === pub.id

            return (
              <article
                key={pub.id}
                id={`pub-${pub.id}`}
                className={`scroll-mt-24 overflow-hidden rounded-xl border bg-[var(--bg-surface)] transition-all ${
                  isHighlighted
                    ? 'highlight-flash border-[var(--accent)]'
                    : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Teaser Visual */}
                  {currentImg && (
                    <div className="relative flex flex-col justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-3 lg:col-span-5 lg:border-b-0 lg:border-r">
                      <div className="group relative overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[#f7f6f3]">
                        <img
                          src={currentImg}
                          alt={`${pub.shortName} abstract visual artwork`}
                          loading="lazy"
                          className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({ src: currentImg, title: `${pub.shortName} — ${pub.venue}` })
                          }
                          aria-label={`Inspect ${pub.shortName} artwork`}
                          className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-black/15 bg-white/90 text-slate-800 opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                          {pub.metrics?.citations && <span>{pub.metrics.citations} cit.</span>}
                          {pub.metrics?.stars && <span>· ★ {pub.metrics.stars}</span>}
                          {pub.metrics?.downloads && <span>· {pub.metrics.downloads}</span>}
                        </div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                          {pub.shortName}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Details Column */}
                  <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-[var(--ink-primary)] px-2 py-0.5 font-mono-tech text-[10.5px] font-medium text-[var(--bg-canvas)]">
                          {pub.venue}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider ${getPillarStyle(pub.pillar)}`}
                        >
                          {getPillarLabel(pub.pillar)}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {pub.role}
                        </span>
                      </div>

                      {pub.highlightBadge &&
                        pub.highlightBadge !== pub.venue && (
                          <div className="mt-2 inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                            <Sparkles className="h-3 w-3" />
                            {pub.highlightBadge}
                          </div>
                        )}

                      <h3 className="mt-2 text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                        {pub.title}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed">
                        {renderAuthors(pub.authors)}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {pub.tldr}
                      </p>

                      {pub.impactNote && (
                        <p className="mt-2.5 border-l-2 border-[var(--accent)]/60 pl-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {pub.impactNote}
                        </p>
                      )}
                    </div>

                    {/* Links & BibTeX */}
                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
                      {pub.links.paper && (
                        <a
                          href={pub.links.paper}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <FileText className="h-3 w-3 text-[var(--accent)]" />
                          Paper
                          <ExternalLink className="h-2.5 w-2.5 text-[var(--ink-muted)]" />
                        </a>
                      )}
                      {pub.links.code && (
                        <a
                          href={pub.links.code}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <Code2 className="h-3 w-3" />
                          Code
                          <ExternalLink className="h-2.5 w-2.5 text-[var(--ink-muted)]" />
                        </a>
                      )}
                      {pub.links.project && (
                        <a
                          href={pub.links.project}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <Globe className="h-3 w-3" />
                          Project
                          <ExternalLink className="h-2.5 w-2.5 text-[var(--ink-muted)]" />
                        </a>
                      )}
                      {pub.links.huggingface && (
                        <a
                          href={pub.links.huggingface}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <span className="font-bold text-amber-500">HF</span>
                          Weights
                          <ExternalLink className="h-2.5 w-2.5 text-[var(--ink-muted)]" />
                        </a>
                      )}
                      {pub.links.video && (
                        <a
                          href={pub.links.video}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <Play className="h-3 w-3 text-[var(--accent)]" />
                          Talk
                          <ExternalLink className="h-2.5 w-2.5 text-[var(--ink-muted)]" />
                        </a>
                      )}

                      <div className="ml-auto flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopyBib(pub)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                        >
                          {copiedBibId === pub.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-500" />
                              Copied BibTeX
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              BibTeX
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedBibId((curr) => (curr === pub.id ? null : pub.id))
                          }
                          aria-label={`Toggle BibTeX preview for ${pub.shortName}`}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                        >
                          <Quote className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {expandedBibId === pub.id && (
                      <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 font-mono-tech text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                        {pub.bibtex}
                      </pre>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Sleek Typographic Rows for Supporting & Earlier / Cross-Domain Works */}
      {compactList.length > 0 && (
        <div className="mt-8">
          {flagshipList.length > 0 && (
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Additional &amp; Earlier Works
              </span>
              <span className="h-px flex-1 bg-[var(--border-hairline)]" />
            </div>
          )}

          <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {compactList.map((pub) => {
              const isHighlighted = highlightedPubId === pub.id
              return (
                <article
                  key={pub.id}
                  id={`pub-${pub.id}`}
                  className={`scroll-mt-24 px-5 py-4 transition-colors hover:bg-[var(--bg-subtle)]/40 ${
                    isHighlighted ? 'highlight-flash bg-[var(--accent-soft)]' : ''
                  }`}
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-tech text-xs font-semibold text-[var(--ink-primary)]">
                          {pub.venue}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider ${getPillarStyle(pub.pillar)}`}
                        >
                          {getPillarLabel(pub.pillar)}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {pub.role}
                        </span>
                        {pub.metrics && (
                          <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                            · {pub.metrics.citations} cit.
                            {pub.metrics.stars ? ` · ★ ${pub.metrics.stars}` : ''}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-[var(--ink-primary)]">
                        {pub.title}
                      </h3>

                      <p className="mt-1 text-xs leading-relaxed">
                        {renderAuthors(pub.authors)}
                      </p>

                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {pub.tldr}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-1.5 md:pt-0.5">
                      {pub.links.paper && (
                        <a
                          href={pub.links.paper}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                        >
                          Paper
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                      {pub.links.code && (
                        <a
                          href={pub.links.code}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                        >
                          Code
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                      {pub.links.video && (
                        <a
                          href={pub.links.video}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                        >
                          <Play className="h-2.5 w-2.5 text-[var(--accent)]" />
                          Talk
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopyBib(pub)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                      >
                        {copiedBibId === pub.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            BibTeX
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="font-mono-tech text-xs font-medium text-[var(--ink-secondary)]">
                {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close figure preview"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto rounded-lg bg-white p-2 dark:bg-[#0f1117]">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="mx-auto max-h-[74vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
