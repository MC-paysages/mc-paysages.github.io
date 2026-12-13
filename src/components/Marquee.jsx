import { Leaf } from 'lucide-react'
import { MARQUEE } from '../data/site'

function Row({ reverse = false, outline = false }) {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="flex overflow-hidden mask-fade-x">
      <ul
        className={`flex shrink-0 items-center gap-10 pr-10 will-change-transform ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        } group-hover:[animation-play-state:paused]`}
        aria-hidden={reverse}
      >
        {[...items, ...items].map((label, i) => (
          <li key={i} className="flex shrink-0 items-center gap-10">
            <span
              className={`whitespace-nowrap font-serif tracking-tight ${
                outline
                  ? 'text-3xl italic text-transparent [-webkit-text-stroke:1px_rgba(247,248,245,0.35)] sm:text-5xl'
                  : 'text-3xl text-lin sm:text-5xl'
              } ${label === 'Devis Gratuit' && !outline ? 'italic text-bois-200' : ''}`}
            >
              {label}
            </span>
            <Leaf className={`h-5 w-5 shrink-0 ${outline ? 'text-lin/25' : 'text-feuille-300'}`} strokeWidth={1.5} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Marquee() {
  return (
    <section aria-label="Nos savoir-faire en bref" className="group relative overflow-hidden bg-foret py-8 sm:py-10">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <p className="sr-only">{MARQUEE.join(', ')}</p>
      <div className="space-y-4 sm:space-y-6">
        <Row />
        <Row reverse outline />
      </div>
    </section>
  )
}
