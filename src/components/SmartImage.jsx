import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Leaf } from 'lucide-react'

/**
 * Image avec chargement progressif et repli élégant :
 * si le fichier est absent de public/images, on affiche un panneau végétal
 * aux couleurs de la marque au lieu d'une icône d'image cassée.
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  label,
  eager = false,
  ...motionProps
}) {
  const [state, setState] = useState('loading')
  const ref = useRef(null)

  useEffect(() => {
    setState('loading')
    const el = ref.current
    if (el && el.complete) setState(el.naturalWidth > 0 ? 'ok' : 'error')
  }, [src])

  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden bg-trait ${className}`}>
      {state !== 'error' && (
        <motion.img
          ref={ref}
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            state === 'ok' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          {...motionProps}
        />
      )}
      {state === 'loading' && (
        <div
          aria-hidden
          className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,#E2E8DF_30%,#EEF2EB_50%,#E2E8DF_70%)] bg-[length:200%_100%]"
        />
      )}
      {state === 'error' && <ImageFallback label={label ?? alt} />}
    </div>
  )
}

export function ImageFallback({ label }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-foret via-[#24503a] to-feuille p-6 text-center text-lin">
      <svg aria-hidden className="absolute -right-10 -bottom-10 h-56 w-56 opacity-15" viewBox="0 0 100 100">
        <path d="M50 95C20 80 8 55 20 25 45 30 70 45 50 95Z" fill="currentColor" />
        <path d="M50 95C60 60 75 35 92 20 98 50 85 80 50 95Z" fill="currentColor" />
      </svg>
      <span className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur">
        <Leaf className="h-5 w-5" strokeWidth={1.5} />
      </span>
      {label && (
        <span className="max-w-[16rem] font-serif text-sm italic leading-snug text-lin/85">{label}</span>
      )}
    </div>
  )
}
