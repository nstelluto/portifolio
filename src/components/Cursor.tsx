import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [label, setLabel] = useState<string | null>(null)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button')
      setHover(!!t)
      setLabel(t?.dataset.cursor ?? null)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <motion.div
      className="cursor"
      style={{ x: sx, y: sy }}
      animate={{ width: label ? 96 : hover ? 48 : 14, height: label ? 96 : hover ? 48 : 14 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    >
      {label && <span>{label}</span>}
    </motion.div>
  )
}
