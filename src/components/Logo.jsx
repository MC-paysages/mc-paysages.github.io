import { useState } from 'react'
import { TreeDeciduous } from 'lucide-react'
import { img } from '../data/site'

/** Logo officiel (extrait du flyer) avec repli sur un pictogramme arbre si le fichier manque. */
export default function Logo({ light = false, compact = false }) {
  const [ok, setOk] = useState(true)
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label="MC Paysages, retour en haut de page">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-500 group-hover:rotate-[8deg]">
        {ok ? (
          <img
            src={img('identite/logo-mc-paysages.webp')}
            alt=""
            className="h-full w-full object-cover"
            onError={() => setOk(false)}
          />
        ) : (
          <TreeDeciduous className="h-5 w-5 text-foret" strokeWidth={1.5} />
        )}
      </span>
      {!compact && (
        <span className="leading-none">
          <span className={`block font-serif text-lg font-medium tracking-tight ${light ? 'text-lin' : 'text-foret'}`}>
            MC Paysages
          </span>
          <span
            className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] ${
              light ? 'text-feuille-300' : 'text-feuille'
            }`}
          >
            Esprit Vert
          </span>
        </span>
      )}
    </a>
  )
}
