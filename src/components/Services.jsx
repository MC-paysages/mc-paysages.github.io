import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import SmartImage from './SmartImage'
import SectionHeading from './SectionHeading'
import Icon from './Icon'
import { CONTACT, SERVICES } from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

// Carte cliquée : on pré-sélectionne le besoin correspondant dans le formulaire de devis
const NEED_FOR = { amenagement: 'amenagement', detente: 'amenagement', entretien: 'tonte', haies: 'tonte', nettoyage: 'nettoyage' }
const preselect = (id) => window.dispatchEvent(new CustomEvent('mc:need', { detail: NEED_FOR[id] }))

const SIZE = {
  xl: 'md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[30rem] lg:min-h-[40rem]',
  wide: 'md:col-span-2 lg:col-span-2 min-h-[22rem] lg:min-h-0',
  tall: 'md:col-span-1 lg:col-span-1 min-h-[26rem] lg:min-h-0',
}

const card = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: 0.5, ease: EASE } },
}
const photo = {
  rest: { scale: 1.02 },
  hover: { scale: 1.09, transition: { duration: 1.2, ease: EASE } },
}
const arrow = {
  rest: { opacity: 0, x: -8, y: 8, rotate: 0 },
  hover: { opacity: 1, x: 0, y: 0, rotate: 0, transition: { duration: 0.4, ease: EASE } },
}
const iconAnim = {
  rest: { rotate: 0, scale: 1 },
  hover: { rotate: [0, -12, 10, 0], scale: 1.12, transition: { duration: 0.6 } },
}

function ServiceCard({ s, i }) {
  return (
    <motion.a
      href="#contact"
      onClick={() => preselect(s.id)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: EASE }}
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[1.75rem] border border-trait bg-white ${SIZE[s.size]}`}
    >
      <motion.div
        variants={card}
        initial="rest"
        whileHover="hover"
        whileFocus="hover"
        animate="rest"
        className="absolute inset-0 flex flex-col justify-end transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-30px_rgba(27,59,43,0.55)]"
      >
        <SmartImage
          src={s.image}
          alt={s.alt}
          label={s.kicker}
          variants={photo}
          className="absolute inset-0 -z-10 h-full w-full"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-foret-900/95 via-foret-900/40 to-transparent" />

        <div className="absolute top-5 right-5 left-5 flex items-start justify-between">
          <motion.span
            variants={iconAnim}
            className="grid h-12 w-12 place-items-center rounded-2xl bg-white/90 text-foret shadow-sm backdrop-blur"
          >
            <Icon name={s.icon} className="h-5 w-5" strokeWidth={1.75} />
          </motion.span>
          <motion.span
            variants={arrow}
            className="grid h-12 w-12 place-items-center rounded-full bg-feuille text-white shadow-lg"
          >
            <ArrowUpRight className="h-5 w-5" />
          </motion.span>
        </div>

        <div className="p-6 sm:p-7">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-feuille-300">{s.kicker}</p>
          <h3
            className={`text-balance font-serif font-light leading-tight text-lin ${
              s.size === 'xl' ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-2xl sm:text-[1.7rem]'
            }`}
          >
            {s.title}
          </h3>
          <p className={`mt-3 max-w-md text-sm leading-relaxed text-lin/75 ${s.size === 'tall' ? 'lg:hidden' : ''}`}>
            {s.text}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {s.tags.map((t) => (
              <li key={t} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-lin/90 backdrop-blur">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.a>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading eyebrow="Nos savoir-faire" title={<>Trois métiers, <em className="text-feuille">une même exigence</em>.</>}>
          Du gazon à la pierre, chaque intervention est pensée pour durer : des finitions nettes, un chantier
          propre et des conseils honnêtes sur ce dont votre extérieur a vraiment besoin.
        </SectionHeading>
      </div>

      <div className="grid auto-rows-[minmax(18rem,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[21rem] lg:gap-5">
        {SERVICES.slice(0, 4).map((s, i) => (
          <ServiceCard key={s.id} s={s} i={i} />
        ))}
        <ServiceCard s={SERVICES[4]} i={4} />

        {/* Carte d'appel à l'action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          className="relative isolate flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-foret p-7 text-lin md:col-span-2 lg:col-span-2"
        >
          <svg aria-hidden viewBox="0 0 200 200" className="absolute -top-16 -right-16 -z-10 h-72 w-72 text-feuille/30">
            <path fill="currentColor" d="M100 190C40 160 15 110 40 40c50 10 100 40 60 150Z" />
            <path fill="currentColor" opacity=".6" d="M100 190c20-70 50-120 85-150 12 60-15 120-85 150Z" />
          </svg>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bois-200">Devis gratuit</p>
            <h3 className="mt-3 max-w-md font-serif text-3xl leading-tight font-light sm:text-4xl">
              Un projet, une haie trop haute, une terrasse à raviver ?
            </h3>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-lin px-6 py-3.5 text-sm font-semibold text-foret transition-colors hover:bg-white">
              Décrire mon besoin
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10">
              <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
