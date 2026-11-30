import { useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react'
import { PROFILE } from '../data/profile'

export function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section id="top" className="pb-14 pt-12 sm:pt-16 md:pb-18 md:pt-20">
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-8">
        {/* Main Bio Column */}
        <div className="md:col-span-8 lg:col-span-9">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>HKU Ph.D. · Archon Robotics · OpenDriveLab</span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              {PROFILE.name}
            </h1>
            <span className="font-mono-tech text-lg font-normal text-[var(--ink-muted)] sm:text-xl">
              {PROFILE.nativeName}
            </span>
          </div>

          <p className="mt-3 text-lg font-medium text-[var(--accent)] sm:text-xl">
            {PROFILE.headline}
          </p>

          <div className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {PROFILE.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Action & Social Links */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--ink-primary)] px-3.5 py-2 text-xs font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied {PROFILE.email}
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                  <Copy className="h-3 w-3 opacity-60" />
                </>
              )}
            </button>

            <a
              href={PROFILE.links.scholar}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
              Google Scholar
              <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" />
            </a>

            <a
              href={PROFILE.links.huggingface}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <span className="font-mono-tech text-[11px] font-semibold text-amber-500">HF</span>
              Hugging Face
              <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#0A66C2]" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" />
            </a>

            {PROFILE.links.cv && (
              <a
                href={PROFILE.links.cv}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <FileText className="h-3.5 w-3.5" />
                CV (PDF)
              </a>
            )}
          </div>
        </div>

        {/* Portrait Column */}
        <div className="flex flex-row items-center gap-5 md:col-span-4 md:flex-col md:items-end lg:col-span-3">
          <div className="relative w-32 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 shadow-xs sm:w-40 md:w-48">
            <img
              src={PROFILE.avatar}
              alt="Qingwen Bu portrait"
              className="aspect-square w-full rounded-xl object-cover"
            />
          </div>
          <div className="space-y-1 text-left md:w-48 md:text-right">
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
              <MapPin className="h-3 w-3 text-[var(--accent)]" />
              {PROFILE.location}
            </div>
            <p className="font-mono-tech text-[10.5px] leading-relaxed text-[var(--ink-muted)]">
              Embodied AI · VLA Pre-training · Humanoid Loco-Manipulation
            </p>
          </div>
        </div>
      </div>

      {/* Compact Single-Row Telemetry Strip */}
      <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {PROFILE.telemetry.map((item) => (
          <div
            key={item.label}
            className="group px-4 py-4 transition-colors hover:bg-[var(--bg-subtle)]/60 sm:px-5"
          >
            <div className="font-mono-tech text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
              {item.value}
            </div>
            <div className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)]">
              {item.label}
            </div>
            <div className="mt-1 font-mono-tech text-[10px] leading-snug text-[var(--ink-muted)]">
              {item.detail}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
