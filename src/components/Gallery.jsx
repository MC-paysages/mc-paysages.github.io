import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import SmartImage from './SmartImage'
import SectionHeading from './SectionHeading'
import { GALLERY, GALLERY_FILTERS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]
const CAT_LABEL = Object.fromEntries(GALLERY_FILTERS.map((f) => [f.id, f.label]))

function Lightbox({ items, index, onClose, onNav }) {
  const item = items[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onNav])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[70] flex flex-col bg-foret-900/95 backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-4 text-lin sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="text-xs font-semibold tracking-[0.2em] text-feuille-300 uppercase">
          {CAT_LABEL[item.cat]} <span className="ml-3 text-lin/50">{index + 1} / {items.length}</span>
        </p>
        <button onClick={onClose} aria-label="Fermer" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={item.src}
            src={item.src}
            alt={item.title}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) onNav(1)
              else if (info.offset.x > 80) onNav(-1)
            }}
            className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </AnimatePresence>
        <button
          onClick={(e) => { e.stopPropagation(); onNav(-1) }}
          aria-label="Photo précédente"
          className="absolute left-2 hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-lin transition-colors hover:bg-white/20 sm:left-6 sm:grid"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onNav(1) }}
          aria-label="Photo suivante"
          className="absolute right-2 hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-lin transition-colors hover:bg-white/20 sm:right-6 sm:grid"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="px-4 py-6 text-center sm:px-8" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.p key={item.title} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-serif text-xl text-lin italic sm:text-2xl">
            {item.title}
          </motion.p>
        </AnimatePresence>
        <p className="mt-2 text-xs text-lin/50 sm:hidden">Balayez pour naviguer</p>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const items = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === filter)), [filter])
  const nav = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length])
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="realisations" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading eyebrow="Réalisations" title={<>Le travail parle <em className="text-feuille">de lui-même</em>.</>}>
          Quelques chantiers récents, photographiés tels quels chez nos clients. Cliquez sur une photo pour
          l’afficher en grand.
        </SectionHeading>
      </div>

      <div className="no-scrollbar -mx-4 mt-12 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div role="tablist" aria-label="Filtrer les réalisations" className="inline-flex gap-1 rounded-full border border-trait bg-white p-1.5">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`relative rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors sm:px-5 ${
                filter === f.id ? 'text-white' : 'text-encre/70 hover:text-foret'
              }`}
            >
              {filter === f.id && (
                <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-foret" transition={{ type: 'spring', bounce: 0.18, duration: 0.6 }} />
              )}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="mt-10 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.li
              layout
              key={g.src}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
              transition={{ duration: 0.7, delay: Math.min(i, 8) * 0.05, ease: EASE }}
              className={g.orientation === 'landscape' ? 'col-span-2 aspect-[8/5]' : 'aspect-[4/5]'}
            >
              <button
                onClick={() => setOpen(i)}
                className="group relative block h-full w-full overflow-hidden rounded-2xl text-left sm:rounded-3xl"
                aria-label={`Agrandir : ${g.title}`}
              >
                <SmartImage
                  src={g.src}
                  alt={g.title}
                  label={g.title}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-foret-900/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-3 bottom-3 left-3 flex translate-y-3 items-end justify-between gap-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-serif text-base leading-tight text-white italic sm:text-lg">{g.title}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/90 text-foret">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {open !== null && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </section>
  )
}
