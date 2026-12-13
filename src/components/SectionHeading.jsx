import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, children, align = 'left', dark = false }) {
  const center = align === 'center'
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${
          dark ? 'text-feuille-300' : 'text-feuille'
        }`}
      >
        <span className={`h-px w-8 ${dark ? 'bg-feuille-300' : 'bg-feuille'}`} />
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className={`text-balance font-serif text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl ${
          dark ? 'text-lin' : 'text-foret'
        }`}
      >
        {title}
      </motion.h2>
      {children && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-6 text-pretty text-base leading-relaxed sm:text-lg ${dark ? 'text-lin/75' : 'text-mousse'} ${
            center ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {children}
        </motion.div>
      )}
    </div>
  )
}
