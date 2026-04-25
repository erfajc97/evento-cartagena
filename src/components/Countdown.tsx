'use client'
import { useEffect, useState } from 'react'

interface Props {
  targetIso: string
  compact?: boolean
}

interface TimeLeft {
  d: number
  h: number
  m: number
  s: number
  done: boolean
}

function calc(target: number): TimeLeft {
  const diff = target - Date.now()
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, done: true }
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
    done: false,
  }
}

const pad = (n: number) => n.toString().padStart(2, '0')

export function Countdown({ targetIso, compact = false }: Props) {
  const target = new Date(targetIso).getTime()
  const [t, setT] = useState<TimeLeft>(() => calc(target))

  useEffect(() => {
    const id = setInterval(() => setT(calc(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const items = [
    { v: t.d, l: 'Días' },
    { v: t.h, l: 'Horas' },
    { v: t.m, l: 'Min' },
    { v: t.s, l: 'Seg' },
  ]

  if (compact) {
    return (
      <div className="inline-flex items-center gap-3 sm:gap-4 font-serif tabular-nums text-[var(--color-ink)]">
        {items.map((it, i) => (
          <span key={it.l} className="flex items-center gap-2 sm:gap-3">
            <span className="text-xl sm:text-2xl tracking-tight">{pad(it.v)}</span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[var(--color-ink-dim)]">{it.l[0]}</span>
            {i < 3 && <span className="text-[var(--color-gold)]/40">·</span>}
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-2.5 w-full">
      {items.map((it) => (
        <div
          key={it.l}
          className="group relative rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-[var(--color-line)] hover:border-[var(--color-gold)]/30 transition-colors duration-500 px-2 py-4 sm:px-3 sm:py-6 text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none [background:radial-gradient(circle_at_50%_-20%,rgba(212,168,87,0.20),transparent_60%)]"></div>
          <div className="relative font-serif font-light text-[clamp(1.6rem,4.4vw,3.4rem)] text-[var(--color-ink)] tabular-nums leading-none">
            {pad(it.v)}
          </div>
          <div className="relative mt-2 sm:mt-3 text-[8px] sm:text-[10px] uppercase tracking-[0.25em] text-[var(--color-ink-dim)]">
            {it.l}
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-px bg-[var(--color-gold)]/40 group-hover:w-12 transition-all duration-700"></div>
        </div>
      ))}
    </div>
  )
}
