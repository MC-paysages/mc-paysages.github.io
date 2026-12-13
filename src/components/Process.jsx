import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Icon from './Icon'
import { STEPS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <section id="methode" className="relative overflow-hidden bg-foret py-24 text-lin sm:py-32">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-feuille/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <SectionHeading dark eyebrow="Notre méthode" title={<>Simple, clair, <em className="text-feuille-300">sans surprise</em>.</>}>
              Trois étapes, un seul interlocuteur. Vous savez ce qui sera fait, quand, et pour quel prix, avant
              que le premier coup de taille-haie ne soit donné.
            </SectionHeading>
          </div>

          <div ref={ref} className="relative lg:col-span-7">
            {/* Ligne de progression au scroll */}
            <div className="absolute top-2 bottom-2 left-[1.6rem] w-px bg-white/15 sm:left-[2.1rem]" />
            <motion.div
              style={{ scaleY: progress }}
              className="absolute top-2 bottom-2 left-[1.6rem] w-px origin-top bg-gradient-to-b from-feuille-300 via-feuille to-bois sm:left-[2.1rem]"
            />

            <ol className="space-y-8 sm:space-y-12">
              {STEPS.map((s, i) => (
                <motion.li
                  key={s.n}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="relative flex gap-5 sm:gap-8"
                >
                  <motion.span
                    initial={{ scale: 0.6, backgroundColor: 'rgba(255,255,255,0.06)' }}
                    whileInView={{ scale: 1, backgroundColor: '#4A8B3B' }}
                    viewport={{ once: true, margin: '-45% 0px -45% 0px' }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="relative z-10 grid h-[3.2rem] w-[3.2rem] shrink-0 place-items-center rounded-full border border-white/20 text-white sm:h-[4.2rem] sm:w-[4.2rem]"
                  >
                    <Icon name={s.icon} className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.6} />
                  </motion.span>

                  <div className="flex-1 rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-500 hover:bg-white/[0.07] sm:p-8">
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-5xl font-light text-bois-200/90 italic sm:text-6xl">{s.n}.</span>
                      <h3 className="font-serif text-2xl leading-tight font-light sm:text-3xl">{s.title}</h3>
                    </div>
                    <p className="mt-4 text-pretty leading-relaxed text-lin/70">{s.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-lin/85">
                          <Check className="h-3.5 w-3.5 text-feuille-300" strokeWidth={3} /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
