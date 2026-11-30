import { Moon, Search, Sun } from 'lucide-react'

interface NavbarProps {
  dark: boolean
  onToggleTheme: () => void
  onOpenPalette: () => void
}

const NAV_LINKS = [
  { href: '#research-route', label: 'Route' },
  { href: '#publications', label: 'Publications' },
  { href: '#vision', label: 'Vision' },
  { href: '#talks', label: 'Talks' },
  { href: '#experience', label: 'Experience' },
]

export function Navbar({ dark, onToggleTheme, onOpenPalette }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink-primary)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-md border border-[var(--border-hairline)] bg-white transition-colors group-hover:border-[var(--accent)] dark:bg-black">
            <img
              src={dark ? './images/archon-logo-dark.png' : './images/archon-logo-light.png'}
              alt="Archon Robotics"
              className="h-full w-full object-contain p-0.5"
            />
          </span>
          <span>Qingwen Bu</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  )
}
