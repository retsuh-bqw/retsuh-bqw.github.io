import { useCallback, useEffect, useState } from 'react'
import { CommandPalette } from './components/CommandPalette'
import { ExperienceAndService } from './components/ExperienceAndService'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Publications, type PubFilter } from './components/Publications'
import { ResearchRoute } from './components/ResearchRoute'
import { TalksSection } from './components/TalksSection'
import { VisionSection } from './components/VisionSection'
import { METRICS_UPDATED_AT, PROFILE, PUBLICATIONS } from './data/profile'

export function App() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false
    return document.documentElement.classList.contains('dark')
  })
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [pubFilter, setPubFilter] = useState<PubFilter>('all')
  const [highlightedPubId, setHighlightedPubId] = useState<string | null>(null)

  const toggleTheme = useCallback(() => {
    setDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light')
      } catch {
        // ignore storage restrictions
      }
      return next
    })
  }, [])

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleJumpToPublication = useCallback((pubId: string) => {
    const targetPub = PUBLICATIONS.find((p) => p.id === pubId)
    if (targetPub) {
      setPubFilter('all')
    }
    setHighlightedPubId(pubId)
    window.setTimeout(() => {
      const el = document.getElementById(`pub-${pubId}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 60)
    window.setTimeout(() => {
      setHighlightedPubId((curr) => (curr === pubId ? null : curr))
    }, 2200)
  }, [])

  const handleNavigateSection = useCallback((hash: string) => {
    const el = document.querySelector(hash)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <Navbar
        dark={dark}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <Hero />
        <ResearchRoute onJumpToPublication={handleJumpToPublication} />
        <Publications
          activeFilter={pubFilter}
          onFilterChange={setPubFilter}
          highlightedPubId={highlightedPubId}
        />
        <VisionSection />
        <TalksSection onJumpToPublication={handleJumpToPublication} />
        <ExperienceAndService dark={dark} />
      </main>

      <footer className="border-t border-[var(--border-hairline)] py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-8">
          <div className="font-mono-tech">
            © {new Date().getFullYear()} {PROFILE.name} · HKU &amp; Archon Robotics · Metrics synced{' '}
            {METRICS_UPDATED_AT}
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono-tech text-[11px]">
            <a
              href={PROFILE.links.scholar}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--ink-primary)]"
            >
              Scholar
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--ink-primary)]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.huggingface}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--ink-primary)]"
            >
              Hugging Face
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--ink-primary)]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="cursor-pointer hover:text-[var(--ink-primary)]"
            >
              Press ⌘K
            </button>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        dark={dark}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onJumpToPublication={handleJumpToPublication}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  )
}

export default App
