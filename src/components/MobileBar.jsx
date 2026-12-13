import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { CONTACT } from '../data/site'

/** Barre d'action flottante, visible uniquement sur mobile après le hero. */
export default function MobileBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="fixed inset-x-3 bottom-3 z-40 md:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="flex gap-2 rounded-full border border-white/10 bg-foret/95 p-1.5 shadow-[0_20px_50px_-15px_rgba(18,42,30,0.8)] backdrop-blur-xl">
            <a href={CONTACT.phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-3 text-sm font-semibold text-lin active:bg-white/10">
              <span className="relative grid h-7 w-7 place-items-center rounded-full bg-white/10">
                <span className="absolute inset-0 animate-ping rounded-full bg-feuille/40" />
                <Phone className="relative h-3.5 w-3.5" />
              </span>
              {CONTACT.phoneDisplay}
            </a>
            <a href="#contact" className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-feuille px-3 py-3 text-sm font-semibold text-white active:bg-bois">
              Devis Gratuit <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
