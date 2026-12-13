import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { CONTACT, NAV } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const light = !scrolled && !open

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all duration-500 sm:px-6 lg:px-8 ${
          scrolled ? 'mt-3' : 'mt-5'
        }`}
      >
        <div
          className={`flex w-full items-center justify-between rounded-full py-2 pr-2 pl-3 transition-all duration-500 ${
            scrolled || open
              ? 'border border-trait/80 bg-lin/80 shadow-[0_10px_40px_-20px_rgba(22,33,27,0.35)] backdrop-blur-xl'
              : 'border border-white/10 bg-white/5 backdrop-blur-sm'
          }`}
        >
          <Logo light={light} />

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Navigation principale">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  light ? 'text-lin/85 hover:text-white' : 'text-encre/75 hover:text-foret'
                }`}
              >
                {item.label}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT.phoneHref}
              className={`hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors md:inline-flex ${
                light ? 'text-lin hover:bg-white/10' : 'text-foret hover:bg-foret/5'
              }`}
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              {CONTACT.phoneDisplay}
            </a>
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-feuille px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(74,139,59,0.9)] transition-all hover:bg-foret sm:inline-flex"
            >
              Devis gratuit
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              className={`grid h-11 w-11 place-items-center rounded-full transition-colors xl:hidden ${
                light ? 'text-lin hover:bg-white/10' : 'text-foret hover:bg-foret/5'
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-2 rounded-3xl border border-trait bg-lin/95 p-6 shadow-2xl backdrop-blur-xl sm:mx-6 xl:hidden"
          >
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  className="flex items-center justify-between border-b border-trait py-4 font-serif text-2xl text-foret"
                >
                  {item.label}
                  <ArrowUpRight className="h-5 w-5 text-feuille" />
                </motion.a>
              ))}
            </nav>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-foret/15 py-3.5 text-sm font-semibold text-foret">
                <Phone className="h-4 w-4" /> Appeler
              </a>
              <a href="#contact" onClick={() => setOpen(false)} className="flex items-center justify-center rounded-full bg-feuille py-3.5 text-sm font-semibold text-white">
                Devis gratuit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
