import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { DesignProject } from '../data/content'

export default function DesignCard({ p, i, wide }: { p: DesignProject; i: number; wide: boolean }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 15 })
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 150, damping: 15 })
  const glowX = useTransform(mx, (v) => `${v * 100}%`)
  const glowY = useTransform(my, (v) => `${v * 100}%`)

  return (
    <motion.a
      href={p.url}
      target="_blank"
      rel="noreferrer"
      className={`design-card ${wide ? 'wide' : ''}`}
      data-cursor="Ver"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.1 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
      onPointerLeave={() => { mx.set(0.5); my.set(0.5) }}
    >
      <div className="design-media" style={{ background: `linear-gradient(135deg, ${p.palette[0]}, ${p.palette[1]})` }}>
        {p.cover ? (
          <img src={p.cover} alt={p.title} loading="lazy" />
        ) : (
          <div className="design-mock" aria-hidden>
            <div className="mock-bar"><i /><i /><i /></div>
            <div className="mock-body">
              <span className="mock-title">{p.title}</span>
              <span className="mock-line" />
              <span className="mock-line short" />
              <div className="mock-grid"><b /><b /><b /></div>
            </div>
          </div>
        )}
        <motion.div className="design-glow" style={{ left: glowX, top: glowY }} />
      </div>
      <div className="design-meta">
        <div>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </div>
        <span className="pill">{p.category}</span>
      </div>
    </motion.a>
  )
}
