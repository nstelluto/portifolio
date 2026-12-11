import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

/** Usa o cursor padrão do sistema; só mostra uma etiqueta discreta ("Ver", "Repo") sobre cards. */
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 600, damping: 40 })
  const sy = useSpring(y, { stiffness: 600, damping: 40 })
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]')
      setLabel(t?.dataset.cursor ?? null)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <motion.div className="cursor-label" style={{ x: sx, y: sy }} aria-hidden>
      <AnimatePresence>
        {label && (
          <motion.span key={label} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.18 }}>
            {label} ↗
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
