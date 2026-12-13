import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'

/** Bouton "aimanté" : il suit légèrement le curseur puis revient en place avec un ressort. */
export default function MagneticButton({ as = 'a', strength = 0.35, className = '', children, ...props }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })
  const tx = useTransform(sx, (v) => v * 0.4)
  const ty = useTransform(sy, (v) => v * 0.4)
  const Cmp = as === 'button' ? motion.button : motion.a

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <Cmp
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={className}
      {...props}
    >
      <motion.span className="relative z-10 inline-flex items-center gap-2" style={{ x: tx, y: ty }}>
        {children}
      </motion.span>
    </Cmp>
  )
}
