import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Copy,
  FileText,
  GitBranch,
  Github,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import { PROFILE, PUBLICATIONS, TALKS } from '../data/profile'

interface CommandPaletteProps {
  open: boolean
  dark: boolean
  onClose: () => void
  onToggleTheme: () => void
  onJumpToPublication: (pubId: string) => void
  onNavigateSection: (hash: string) => void
}

interface PaletteItem {
  id: string
  group: 'Navigation' | 'Publications' | 'Talks' | 'Actions'
  label: string
  meta?: string
  keywords: string
  icon: 'section' | 'paper' | 'theme' | 'copy' | 'external'
  run: () => void
}

export function CommandPalette({
  open,
  dark,
  onClose,
  onToggleTheme,
  onJumpToPublication,
  onNavigateSection,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const items: PaletteItem[] = useMemo(() => {
    const navItems: PaletteItem[] = [
      {
        id: 'nav-route',
        group: 'Navigation',
        label: 'Research Route · Lineage Graph',
        meta: '#research-route',
        keywords: 'route graph lineage data model control',
        icon: 'section',
        run: () => onNavigateSection('#research-route'),
      },
      {
        id: 'nav-pubs',
        group: 'Navigation',
        label: 'Selected Publications',
        meta: '#publications',
        keywords: 'papers publications bibtex flagship',
        icon: 'section',
        run: () => onNavigateSection('#publications'),
      },
      {
        id: 'nav-vision',
        group: 'Navigation',
        label: 'Research Vision · Whole-Body Intelligence',
        meta: '#vision',
        keywords: 'vision future whole-body humanoid egonomy seed scaling',
        icon: 'section',
        run: () => onNavigateSection('#vision'),
      },
      {
        id: 'nav-talks',
        group: 'Navigation',
        label: 'Selected Talks & Videos',
        meta: '#talks',
        keywords: 'talks videos presentations youtube bilibili lumina baai rss',
        icon: 'section',
        run: () => onNavigateSection('#talks'),
      },
      {
        id: 'nav-exp',
        group: 'Navigation',
        label: 'Experience & Education',
        meta: '#experience',
        keywords: 'experience education hku archon seed opendrivelab sjtu hust',
        icon: 'section',
        run: () => onNavigateSection('#experience'),
      },
    ]

    const pubItems: PaletteItem[] = PUBLICATIONS.map((pub) => ({
      id: `pub-${pub.id}`,
      group: 'Publications',
      label: `${pub.shortName} — ${pub.title}`,
      meta: pub.venue,
      keywords: `${pub.shortName} ${pub.title} ${pub.venue} ${pub.pillar} ${pub.role}`,
      icon: 'paper',
      run: () => onJumpToPublication(pub.id),
    }))

    const actionItems: PaletteItem[] = [
      {
        id: 'act-theme',
        group: 'Actions',
        label: dark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        meta: 'Theme',
        keywords: 'theme dark light mode toggle',
        icon: 'theme',
        run: () => onToggleTheme(),
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        meta: 'Clipboard',
        keywords: 'email contact copy',
        icon: 'copy',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {})
        },
      },
      {
        id: 'act-archon-blog',
        group: 'Actions',
        label: 'Read Blog: Experience, Engineered (Archon Robotics)',
        meta: 'Blog · Nov 2026',
        keywords: 'archon blog experience engineered data platform whole-body',
        icon: 'external',
        run: () =>
          window.open(
            'https://www.archon.tech/research/experience-engineered',
            '_blank',
            'noopener,noreferrer'
          ),
      },
      {
        id: 'act-scholar',
        group: 'Actions',
        label: 'Open Google Scholar Profile',
        meta: 'External',
        keywords: 'google scholar citations',
        icon: 'external',
        run: () => window.open(PROFILE.links.scholar, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub (@retsuh-bqw)',
        meta: 'External',
        keywords: 'github code open source',
        icon: 'external',
        run: () => window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-hf',
        group: 'Actions',
        label: 'Open Hugging Face (@qwbu)',
        meta: 'External',
        keywords: 'huggingface weights models datasets',
        icon: 'external',
        run: () => window.open(PROFILE.links.huggingface, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        meta: 'External',
        keywords: 'linkedin profile social network career',
        icon: 'external',
        run: () => window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ]

    const talkItems: PaletteItem[] = TALKS.map((talk) => ({
      id: `talk-${talk.id}`,
      group: 'Talks',
      label: `Talk: ${talk.title}`,
      meta: `${talk.platform} · ${talk.date}`,
      keywords: `talk video ${talk.title} ${talk.nativeTitle ?? ''} ${talk.venue} ${talk.platform}`,
      icon: 'external',
      run: () => window.open(talk.videoUrl, '_blank', 'noopener,noreferrer'),
    }))

    return [...navItems, ...pubItems, ...talkItems, ...actionItems]
  }, [dark, onJumpToPublication, onNavigateSection, onToggleTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q))
    )
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIdx(0)
      window.setTimeout(() => inputRef.current?.focus(), 10)
    }
  }, [open])

  useEffect(() => {
    setActiveIdx(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx((i) => (filtered.length === 0 ? 0 : (i + 1) % filtered.length))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx((i) =>
          filtered.length === 0 ? 0 : (i - 1 + filtered.length) % filtered.length
        )
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault()
        filtered[activeIdx].run()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIdx, filtered, onClose, open])

  if (!open) return null

  const renderIcon = (icon: PaletteItem['icon'], id: string) => {
    if (icon === 'paper') return <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
    if (icon === 'theme')
      return dark ? (
        <Sun className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <Moon className="h-3.5 w-3.5 shrink-0" />
      )
    if (icon === 'copy') return <Copy className="h-3.5 w-3.5 shrink-0" />
    if (icon === 'external') {
      if (id.includes('github')) return <Github className="h-3.5 w-3.5 shrink-0" />
      if (id.includes('scholar')) return <BookOpen className="h-3.5 w-3.5 shrink-0" />
      return <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
    }
    return id.includes('route') ? (
      <GitBranch className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
    ) : (
      <Compass className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
    )
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--ink-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a paper, pillar, section, or action..."
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono-tech text-xs text-[var(--ink-muted)]">
              No matching papers or commands.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.run()
                    onClose()
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {renderIcon(item.icon, item.id)}
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  {item.meta && (
                    <span className="shrink-0 font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                      {item.meta}
                    </span>
                  )}
                </button>
              )
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 py-2 font-mono-tech text-[10px] text-[var(--ink-muted)]">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>Qingwen Bu · Academic Index</span>
        </div>
      </div>
    </div>
  )
}
