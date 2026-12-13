import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform,
} from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, Droplets } from 'lucide-react'
import SmartImage from './SmartImage'
import SectionHeading from './SectionHeading'
import { BEFORE_AFTER } from '../data/site'

const SURFACES = ['Dalles & terrasses', 'Escaliers extérieurs', 'Murets & façades basses', 'Allées de jardin', 'Abris de jardin']

/** Comparateur Avant / Après : glisser à la souris, au doigt ou au clavier (flèches). */
function Slider({ item }) {
  const box = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(box, { once: true, amount: 0.5 })
  const pos = useMotionValue(50)
  const [value, setValue] = useState(50)
  const [dragging, setDragging] = useState(false)
  const clip = useTransform(pos, (v) => `inset(0 ${100 - v}% 0 0)`)
  const left = useTransform(pos, (v) => `${v}%`)
  useMotionValueEvent(pos, 'change', (v) => setValue(Math.round(v)))

  // Petite démonstration du geste à la première apparition
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(pos, [50, 28, 72, 50], { duration: 2.4, ease: 'easeInOut', delay: 0.3 })
    return () => c.stop()
  }, [inView, reduce, pos, item.id])

  const setFromX = (clientX) => {
    const r = box.current.getBoundingClientRect()
    pos.stop?.()
    pos.set(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }

  const onDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    setFromX(e.clientX)
  }
  const onMove = (e) => dragging && setFromX(e.clientX)
  const onUp = () => setDragging(false)
  const onKey = (e) => {
    const step = e.shiftKey ? 10 : 4
    if (e.key === 'ArrowLeft') { e.preventDefault(); pos.set(Math.max(0, pos.get() - step)) }
    if (e.key === 'ArrowRight') { e.preventDefault(); pos.set(Math.min(100, pos.get() + step)) }
    if (e.key === 'Home') pos.set(0)
    if (e.key === 'End') pos.set(100)
  }

  return (
    <div
      ref={box}
      role="slider"
      tabIndex={0}
      aria-label={`Comparateur avant / après : ${item.label}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={`${value} % de la photo avant visible`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
      style={{ aspectRatio: item.ratio, touchAction: 'pan-y' }}
      className={`relative w-full select-none overflow-hidden rounded-[1.75rem] bg-trait shadow-[0_40px_80px_-40px_rgba(22,33,27,0.6)] ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Après en fond, Avant par-dessus et rogné */}
      <SmartImage src={item.after} alt={`${item.label} après nettoyage haute pression`} label="Après" className="absolute inset-0 h-full w-full" />
      <motion.div style={{ clipPath: clip }} className="absolute inset-0">
        <SmartImage src={item.before} alt={`${item.label} avant nettoyage`} label="Avant" className="h-full w-full" />
      </motion.div>

      <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-encre/70 px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-white uppercase backdrop-blur">
        Avant
      </span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-feuille px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-white uppercase">
        Après
      </span>

      {/* Poignée centrale */}
      <motion.div style={{ left }} className="pointer-events-none absolute inset-y-0 w-0">
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white/95 shadow-[0_0_20px_rgba(0,0,0,0.35)]" />
        <motion.div
          animate={{ scale: dragging ? 1.12 : 1 }}
          className="absolute top-1/2 left-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-foret text-white shadow-xl"
        >
          <ChevronLeft className="h-4 w-4 -mr-0.5" strokeWidth={2.5} />
          <ChevronRight className="h-4 w-4 -ml-0.5" strokeWidth={2.5} />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function BeforeAfter() {
  const [active, setActive] = useState(BEFORE_AFTER[0].id)
  const item = BEFORE_AFTER.find((b) => b.id === active)

  return (
    <section id="avant-apres" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-feuille/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-20 lg:px-8">
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Nettoyage haute pression & rénovation"
            title={<>Glissez, <em className="text-feuille">constatez</em>.</>}
          >
            Mousses, lichens, traces noires : le temps ternit la pierre et rend les marches glissantes. Notre
            nettoyage haute pression décape en profondeur et redonne à vos surfaces leur teinte d’origine, sans
            les abîmer.
          </SectionHeading>

          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Choisir un chantier">
            {BEFORE_AFTER.map((b) => (
              <button
                key={b.id}
                role="tab"
                aria-selected={active === b.id}
                onClick={() => setActive(b.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active === b.id ? 'text-white' : 'text-foret hover:bg-lin'
                }`}
              >
                {active === b.id && (
                  <motion.span layoutId="ba-pill" className="absolute inset-0 rounded-full bg-foret" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />
                )}
                <span className="relative">{b.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-5 flex items-start gap-3 text-sm text-mousse"
            >
              <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-feuille" />
              {item.caption}
            </motion.p>
          </AnimatePresence>

          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SURFACES.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 rounded-2xl border border-trait bg-lin px-4 py-3 text-sm font-medium text-encre"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-feuille/15 text-feuille">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {s}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.97, rotate: -1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.97, rotate: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Slider item={item} />
              </motion.div>
            </AnimatePresence>
            <p className="mt-4 text-center text-xs font-medium tracking-wide text-mousse">
              Faites glisser la poignée pour comparer
            </p>
            <div aria-hidden className="absolute -right-6 -bottom-6 -z-10 hidden h-40 w-40 rounded-[2rem] bg-bois/20 sm:block" />
          </div>
        </div>
      </div>
    </section>
  )
}
