import { useEffect, useRef } from 'react'
import { designProjects } from '../data/content'

/**
 * Faixa curva com as capas dos projetos passando atrás do hero.
 * Cada card gira em Y conforme a distância do centro da tela, o que dá o efeito de "tambor" 3D.
 */
export default function HeroReel() {
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const images = designProjects.map((p) => p.cover ?? p.poster).filter(Boolean) as string[]
  const items = [...images, ...images]

  useEffect(() => {
    const el = track.current
    const box = wrap.current
    if (!el || !box) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cards = Array.from(el.children) as HTMLElement[]
    let x = 0
    let last = performance.now()
    let raf = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(box)

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      if (visible) {
        const half = el.scrollWidth / 2
        if (!reduce) { x -= dt * 0.04; if (-x >= half) x += half }
        el.style.transform = `translate3d(${x}px,0,0)`
        const mid = window.innerWidth / 2
        for (const c of cards) {
          const r = c.getBoundingClientRect()
          const d = Math.max(-1.4, Math.min(1.4, (r.left + r.width / 2 - mid) / mid))
          c.style.transform = `rotateY(${d * -38}deg) translateZ(${Math.abs(d) * 150 - 90}px)`
          c.style.opacity = String(0.55 + Math.min(Math.abs(d), 1) * 0.3)
        }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  return (
    <div className="hero-reel" ref={wrap} aria-hidden>
      <div className="hero-reel-track" ref={track}>
        {items.map((src, i) => (
          <div className="hero-reel-card" key={i}>
            <img src={src} alt="" loading={i < 6 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
    </div>
  )
}
