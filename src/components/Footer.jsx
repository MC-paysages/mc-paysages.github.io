import { ArrowUp, Mail, Phone } from 'lucide-react'
import Logo from './Logo'
import { CONTACT, NAV } from '../data/site'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-foret-900 pt-20 pb-28 text-lin md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="max-w-4xl text-balance font-serif text-3xl leading-tight font-light sm:text-5xl">
          Donnez vie aux espaces extérieurs, <em className="text-feuille-300">en harmonie avec la nature</em>, pour un monde plus vert.
        </p>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-lin/60">
              {CONTACT.subtitle}. Entretien et création de jardins, aménagement et occultation, nettoyage haute
              pression. Devis gratuit pour particuliers et professionnels.
            </p>
          </div>
          <nav aria-label="Plan du site">
            <p className="text-xs font-semibold tracking-[0.2em] text-feuille-300 uppercase">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-sm text-lin/70">
              {NAV.map((n) => (
                <li key={n.href}><a href={n.href} className="transition-colors hover:text-white">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-feuille-300 uppercase">Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-2 text-lin/80 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 text-feuille-300" /> {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="flex items-center gap-2 break-all text-lin/80 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-feuille-300" /> {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 text-xs text-lin/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} MC Paysages · Esprit Vert. Tous droits réservés.</p>
          <a href="#top" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-lin/70 transition-colors hover:bg-white/5 hover:text-white">
            Haut de page <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none mt-10 text-center font-serif text-[22vw] leading-none font-light text-white/[0.03] select-none md:mt-4">
        Esprit Vert
      </p>
    </footer>
  )
}
