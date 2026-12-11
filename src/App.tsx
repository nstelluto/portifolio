import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import { useEffect, useRef, useState } from 'react'
import Cursor from './components/Cursor'
import Magnetic from './components/Magnetic'
import DesignCard from './components/DesignCard'
import { FadeUp, SplitReveal } from './components/Reveal'
import { codeProjects, designProjects, profile } from './data/content'

const ease = [0.16, 1, 0.3, 1] as const

function Loader({ done }: { done: () => void }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v >= 100 ? 100 : v + 4)), 22)
    return () => clearInterval(id)
  }, [])
  useEffect(() => { if (n === 100) setTimeout(done, 250) }, [n, done])
  return (
    <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease }}>
      <span className="loader-name">{profile.name}</span>
      <span className="loader-count">{n}%</span>
    </motion.div>
  )
}

function Nav() {
  const links = [['Design', '#design'], ['Código', '#code'], ['Sobre', '#about'], ['Contato', '#contact']]
  return (
    <motion.header className="nav" initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease, delay: 0.2 }}>
      <a href="#top" className="logo">nat<em>.</em></a>
      <nav>
        {links.map(([l, h]) => (
          <a key={h} href={h} className="nav-link"><span data-text={l}>{l}</span></a>
        ))}
      </nav>
      <a href="#contact" className="nav-cta">Vamos conversar</a>
    </motion.header>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  return (
    <section className="hero" id="top" ref={ref}>
      <div className="blobs" aria-hidden>
        <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
      </div>
      <motion.div className="hero-inner" style={{ y, scale, opacity }}>
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <span className="dot" /> Aberta a oportunidades remotas e internacionais
        </motion.p>
        <h1 className="hero-title">
          <SplitReveal text="Design que" />
          <br />
          <SplitReveal text="ganha vida" className="serif" delay={0.15} />
          <br />
          <SplitReveal text="em código." delay={0.3} />
        </h1>
        <div className="hero-bottom">
          <FadeUp delay={0.6}><p className="hero-sub">{profile.tagline}</p></FadeUp>
          <FadeUp delay={0.7}>
            <div className="hero-ctas">
              <Magnetic><a href="#design" className="btn primary">Ver projetos ↓</a></Magnetic>
              <Magnetic><a href={profile.links.figma} target="_blank" rel="noreferrer" className="btn ghost">Figma ↗</a></Magnetic>
            </div>
          </FadeUp>
        </div>
      </motion.div>
    </section>
  )
}

function Marquee() {
  const items = [...profile.skills, ...profile.skills]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {items.map((s, i) => (<span key={i}>{s}<i>✦</i></span>))}
      </div>
    </div>
  )
}

function SectionHead({ index, title, kicker }: { index: string; title: string; kicker: string }) {
  return (
    <div className="section-head">
      <span className="mono">{index}</span>
      <h2><SplitReveal text={title} /></h2>
      <FadeUp><p>{kicker}</p></FadeUp>
    </div>
  )
}

function DesignWork() {
  return (
    <section className="section" id="design">
      <SectionHead index="(01) — Design" title="Projetos de UI/UX" kicker="Interfaces, sistemas e protótipos criados no Figma." />
      <div className="design-grid">
        {designProjects.map((p, i, a) => <DesignCard key={p.title} p={p} i={i} wide={i % 3 === 0 || (i === a.length - 1 && i % 3 === 1)} />)}
      </div>
      <FadeUp className="center">
        <Magnetic><a href={profile.links.figma} target="_blank" rel="noreferrer" className="btn ghost">Ver tudo na Figma Community ↗</a></Magnetic>
      </FadeUp>
    </section>
  )
}

function CodeWork() {
  const [active, setActive] = useState<number | null>(null)
  const stacks = ['Todos', ...Array.from(new Set(codeProjects.flatMap((p) => p.stack[0])))]
  const [filter, setFilter] = useState('Todos')
  const list = codeProjects.filter((p) => filter === 'Todos' || p.stack[0] === filter)
  return (
    <section className="section dark" id="code">
      <SectionHead index="(02) — Código" title="Projetos de programação" kicker="Apps web e mobile que desenhei e desenvolvi de ponta a ponta." />
      <div className="filters">
        {stacks.map((s) => (
          <button key={s} className={`chip ${filter === s ? 'on' : ''}`} onClick={() => setFilter(s)}>
            {filter === s && <motion.span layoutId="chip-bg" className="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span>{s}</span>
          </button>
        ))}
      </div>
      <motion.ul className="code-list" layout onPointerLeave={() => setActive(null)}>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.name}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: active === null || active === i ? 1 : 0.35, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease }}
              onPointerEnter={() => setActive(i)}
            >
              <a href={p.repo} target="_blank" rel="noreferrer" data-cursor="Repo">
                <span className="mono year">{p.year}</span>
                <span className="code-name">{p.name}</span>
                <span className="code-desc">{p.description}</span>
                <span className="code-stack">{p.stack.map((s) => <em key={s}>{s}</em>)}</span>
                <span className="arrow">↗</span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}

function About() {
  const ref = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const { scrollYProgress: photoProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const photoY = useTransform(photoProgress, [0, 1], ['-8%', '8%'])
  const words = profile.about.headline.split(' ')
  return (
    <section className="section" id="about">
      <span className="mono">(03) — Sobre</span>
      <div className="about-grid">
        <motion.div
          className="about-photo"
          ref={photoRef}
          initial={{ clipPath: 'inset(100% 0% 0% 0% round 28px)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.2, ease }}
          data-cursor="Oi!"
        >
          <motion.img src={profile.about.photo} alt={`Foto de ${profile.name}`} style={{ y: photoY, scale: 1.18 }} />
          <span className="about-badge"><span className="dot" /> {profile.role}</span>
        </motion.div>
        <div className="about-content">
          <div className="about-text" ref={ref}>
            {words.map((w, i) => {
              const start = i / words.length
              return <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>{w}</Word>
            })}
          </div>
          <div className="about-paragraphs">
            {profile.about.paragraphs.map((p, i) => <FadeUp key={i} delay={i * 0.08}><p>{p}</p></FadeUp>)}
          </div>
          <FadeUp className="about-skills">
            {profile.skills.map((s) => <span key={s} className="skill">{s}</span>)}
          </FadeUp>
          <FadeUp><p className="about-available"><span className="dot" /> {profile.about.availability}</p></FadeUp>
        </div>
      </div>
      <div className="stats">
        {profile.about.stats.map(([a, b], i) => (
          <FadeUp key={b} delay={i * 0.1} className="stat"><strong>{a}</strong><span>{b}</span></FadeUp>
        ))}
      </div>
    </section>
  )
}

function Word({ children, progress, range }: { children: string; progress: ReturnType<typeof useScroll>['scrollYProgress']; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <span className="mono">(04) — Contato</span>
      <h2 className="contact-title">
        <SplitReveal text="Vamos criar" />
        <br />
        <SplitReveal text="algo incrível?" className="serif" delay={0.15} />
      </h2>
      <div className="contact-links">
        {profile.email && <Magnetic><a className="btn primary big" href={`mailto:${profile.email}`}>{profile.email}</a></Magnetic>}
        {profile.socials.map((s) => (
          <Magnetic key={s.label}><a className="btn ghost" href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a></Magnetic>
        ))}
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location}</span>
        <a href="#top">Voltar ao topo ↑</a>
      </footer>
    </section>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    let id = 0
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      e.preventDefault()
      lenis.scrollTo(a.getAttribute('href')!, { offset: -20 })
    }
    document.addEventListener('click', onClick)
    return () => { cancelAnimationFrame(id); lenis.destroy(); document.removeEventListener('click', onClick) }
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader done={() => setLoading(false)} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav />
      {!loading && (
        <main>
          <Hero />
          <Marquee />
          <DesignWork />
          <CodeWork />
          <About />
          <Contact />
        </main>
      )}
    </>
  )
}
