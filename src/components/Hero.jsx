import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Phone, ShieldCheck, Users } from 'lucide-react'
import SmartImage from './SmartImage'
import MagneticButton from './MagneticButton'
import { CONTACT, HERO } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

// Le slogan, découpé en lignes ; les mots en italique sont mis en valeur
const LINES = [
  [{ w: 'Donnez' }, { w: 'vie' }, { w: 'aux' }, { w: 'espaces' }],
  [{ w: 'extérieurs,' }, { w: 'en', i: true }, { w: 'harmonie', i: true }],
  [{ w: 'avec', i: true }, { w: 'la', i: true }, { w: 'nature.', i: true }],
]

function WordReveal() {
  let index = 0
  return (
    <h1 className="font-serif text-[2.6rem] leading-[1.02] font-light tracking-[-0.02em] text-lin sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
      <span className="sr-only">{CONTACT.slogan}</span>
      <span aria-hidden>
        {LINES.map((line, li) => (
          <span key={li} className="block">
            {line.map(({ w, i }) => {
              const d = 0.35 + index++ * 0.075
              return (
                <span key={w + li} className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0">
                  <motion.span
                    className={`inline-block will-change-transform ${i ? 'italic text-feuille-300' : ''}`}
                    initial={{ y: '110%', rotate: 4 }}
                    animate={{ y: '0%', rotate: 0 }}
                    transition={{ duration: 1.1, delay: d, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                </span>
              )
            })}
          </span>
        ))}
      </span>
    </h1>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '35%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const insetY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-40%'])

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-foret-900">
      {/* Visuel plein écran : parallaxe au scroll + zoom lent continu (Ken Burns) */}
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <SmartImage
          src={HERO.image}
          alt={HERO.imageAlt}
          eager
          fetchPriority="high"
          label="Aménagement paysager MC Paysages"
          className="h-full w-full bg-foret"
          imgClassName="animate-kenburns origin-[60%_40%]"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-foret-900 via-foret-900/55 to-foret-900/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foret-900/80 via-foret-900/25 to-transparent" />
      <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.08] mix-blend-overlay" />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 pt-36 pb-16 sm:px-6 sm:pb-20 lg:grid-cols-12 lg:px-8 lg:pb-24"
      >
        <div className="lg:col-span-8">
          {/* Badge flottant */}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="mb-8 inline-flex"
          >
            <motion.span
              animate={reduce ? {} : { y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 py-2 pr-4 pl-2 text-sm font-medium text-lin shadow-lg backdrop-blur-md"
            >
              <span className="relative flex h-7 items-center rounded-full bg-feuille px-3 text-xs font-semibold tracking-wide text-white">
                <span className="mr-2 inline-flex h-2 w-2">
                  <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-white/80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                Devis Gratuit
              </span>
              Réponse rapide
            </motion.span>
          </motion.a>

          <WordReveal />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
            className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-lin/80 sm:text-lg"
          >
            Pour un monde plus vert. Entretien de jardins, taille de haies, terrasses, clôtures et nettoyage
            haute pression : MC Paysages soigne vos extérieurs avec précision, pour les particuliers comme
            pour les professionnels.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.35, ease: EASE }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MagneticButton
              href="#contact"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-feuille px-7 py-4 text-base font-semibold text-white shadow-[0_18px_40px_-14px_rgba(74,139,59,0.9)]"
            >
              <span className="absolute inset-0 -z-0 origin-left scale-x-0 rounded-full bg-bois transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
              Demander mon devis gratuit
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton
              href={CONTACT.phoneHref}
              strength={0.25}
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-4 text-base font-semibold text-lin backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <Phone className="h-5 w-5" />
              {CONTACT.phoneDisplay}
            </MagneticButton>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-lin/70"
          >
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-feuille-300" /> Intervention soignée</li>
            <li className="flex items-center gap-2"><Users className="h-4 w-4 text-feuille-300" /> Particuliers & professionnels</li>
          </motion.ul>
        </div>

        {/* Carte asymétrique flottante */}
        <motion.figure
          style={{ y: insetY }}
          initial={{ opacity: 0, y: 60, rotate: 3 }}
          animate={{ opacity: 1, rotate: -2 }}
          transition={{ duration: 1.2, delay: 0.9, ease: EASE }}
          className="hidden self-end lg:col-span-4 lg:block"
        >
          <div className="ml-auto w-full max-w-[19rem] rounded-[1.75rem] border border-white/15 bg-white/10 p-2 shadow-2xl backdrop-blur-md">
            <SmartImage
              src={HERO.inset}
              alt={HERO.insetAlt}
              className="aspect-[4/5] rounded-[1.35rem]"
              label="Pergola végétale"
            />
            <figcaption className="flex items-center justify-between px-3 pt-3 pb-1.5 text-xs text-lin/80">
              <span className="font-serif text-sm italic text-lin">Pergola végétale & bardage bois</span>
              <span className="rounded-full bg-bois/90 px-2 py-0.5 font-semibold text-white">Réalisé</span>
            </figcaption>
          </div>
        </motion.figure>
      </motion.div>

      <motion.a
        href="#services"
        aria-label="Découvrir nos savoir-faire"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-lin/60 md:flex"
      >
        Défiler
        <motion.span
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="grid h-9 w-6 place-items-start justify-center rounded-full border border-white/30 pt-1.5"
        >
          <ArrowDown className="h-3 w-3" />
        </motion.span>
      </motion.a>
    </section>
  )
}
