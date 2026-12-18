import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { LogoMark, Wordmark } from './components/Logo'
import Lenis from 'lenis'

// PDF do currículo por idioma (espanhol usa o inglês)
const cvUrl = (lang: string) => (lang === 'pt' ? 'cv/natalia-stelluto-cv-pt.pdf' : 'cv/natalia-stelluto-cv-en.pdf')
import { useEffect, useRef, useState } from 'react'
import Cursor from './components/Cursor'
import Magnetic from './components/Magnetic'
import DesignCard from './components/DesignCard'
import Floating from './components/Floating'
import HeroReel from './components/HeroReel'
import CaseModal from './components/CaseModal'
import { clients, testimonials } from './data/content'
import { lockScroll, setLenis } from './lib/scroll'
import { initAnalytics } from './lib/track'
import { FadeUp, SplitReveal } from './components/Reveal'
import { codeProjects, designProjects, faqs, processSteps, profile, services } from './data/content'
import { LangProvider, langs, ui, useLang } from './i18n'

const ease = [0.16, 1, 0.3, 1] as const

function BrFlag({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 20 14" aria-hidden className="flag">
      <rect width="20" height="14" rx="2" fill="#009c3b" />
      <path d="M10 1.6 18.2 7 10 12.4 1.8 7z" fill="#ffdf00" />
      <circle cx="10" cy="7" r="3.1" fill="#002776" />
      <path d="M7 6.3c2-.6 4.2-.4 6 .7" stroke="#fff" strokeWidth=".6" fill="none" />
    </svg>
  )
}

function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang" role="group" aria-label="Idioma / Language">
      {langs.map((l) => (
        <button key={l.code} className={lang === l.code ? 'on' : ''} onClick={() => setLang(l.code)} aria-pressed={lang === l.code} title={l.name}>
          {lang === l.code && <motion.span layoutId="lang-bg" className="lang-bg" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
          <span>{l.label}</span>
        </button>
      ))}
    </div>
  )
}

function Loader({ done }: { done: () => void }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v >= 100 ? 100 : v + 4)), 22)
    return () => clearInterval(id)
  }, [])
  useEffect(() => { if (n === 100) setTimeout(done, 250) }, [n, done])
  return (
    <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease }}>
      <span className="loader-name"><LogoMark size={64} ink="#14091F" dot="#3D1470" /><Wordmark /></span>
      <span className="loader-count">{n}%</span>
    </motion.div>
  )
}

function Nav() {
  const { t, lang } = useLang()
  const links = [[t(ui.nav.design), '#design'], [t(ui.nav.services), '#services'], [t(ui.nav.about), '#about'], [t(ui.nav.contact), '#contact']]
  const [active, setActive] = useState('')
  const [menu, setMenu] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!menu) return
    lockScroll(true)
    document.documentElement.classList.add('menu-open')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    // Fecha ao tocar fora do painel (o botão do menu cuida de si mesmo)
    const onDown = (e: PointerEvent) => {
      const el = e.target as HTMLElement
      if (!panel.current?.contains(el) && !el.closest('.burger, .lang')) setMenu(false)
    }
    window.addEventListener('pointerdown', onDown)
    const onResize = () => window.innerWidth > 720 && setMenu(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => { lockScroll(false); document.documentElement.classList.remove('menu-open'); window.removeEventListener('pointerdown', onDown); window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [menu])
  useEffect(() => {
    // Destaca no menu a seção que ocupa a linha a 40% da altura da tela
    const ids = ['design', 'code', 'services', 'about', 'contact']
    const onScroll = () => {
      const line = window.innerHeight * 0.4
      let cur = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) cur = id
      }
      if (window.scrollY > 200 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact'
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  return (
    <motion.header className={`nav${menu ? ' menu-open' : ''}`} initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease, delay: 0.2 }}>
      <a href="#top" className="logo" aria-label="Stelluto Design"><LogoMark /><Wordmark /></a>
      <nav>
        {links.map(([l, h]) => (
          <a key={h} href={h} className={`nav-link${active === h.slice(1) ? ' active' : ''}`} aria-current={active === h.slice(1) ? 'true' : undefined}>
            {active === h.slice(1) && <motion.span layoutId="nav-active" className="nav-underline" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span data-text={l}>{l}</span>
          </a>
        ))}
      </nav>
      <div className="nav-right">
        <LangSwitch />
        <a href="#contact-form" className="nav-cta">{t(ui.nav.cta)}</a>
        <button type="button" className={`burger${menu ? ' is-open' : ''}`} onClick={() => setMenu((v) => !v)}
          aria-expanded={menu} aria-controls="mobile-menu" aria-label={t(menu ? ui.nav.close : ui.nav.menu)}>
          <span /><span />
        </button>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.div id="mobile-menu" className="mmenu" ref={panel}
            initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease }}>
            <nav aria-label="Menu" className="mmenu-main">
              {[links[0], [t(ui.nav.code), '#code'], ...links.slice(1)].map(([l, h], i) => (
                <motion.a key={h} href={h} onClick={() => setMenu(false)} className={active === h.slice(1) ? 'active' : ''}
                  aria-current={active === h.slice(1) ? 'true' : undefined}
                  initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.035, duration: 0.3, ease }}>
                  {l}<span aria-hidden>→</span>
                </motion.a>
              ))}
            </nav>
            <ul className="mmenu-sub">
              {profile.socials.filter((s) => s.label !== 'WhatsApp').map((s) => (
                <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
              ))}
              <li><a href={cvUrl(lang)} download>{t(ui.hero.cv)}</a></li>
            </ul>
            <div className="mmenu-foot">
              <a href="#contact-form" className="mbtn primary" onClick={() => setMenu(false)}>{t(ui.nav.cta)}</a>
              <a href={profile.links.whatsapp} target="_blank" rel="noreferrer" className="mbtn ghost"><WaIcon /> WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

function Hero() {
  const { t } = useLang()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  return (
    <section className="hero" id="top" ref={ref}>
      <HeroReel />
      <div className="hero-shade" aria-hidden />
      <motion.div className="hero-inner" style={{ y, scale, opacity }}>
        <div className="hero-main">
        <h1 className="hero-title">
          <SplitReveal text={t(ui.hero.l1)} />
          <br />
          <SplitReveal text={t(ui.hero.l2)} className="serif" delay={0.15} />
          <br />
          <SplitReveal text={t(ui.hero.l3)} delay={0.3} />
        </h1>
        <div className="hero-bottom">
          <FadeUp delay={0.6}><p className="hero-sub">{t(ui.hero.sub)}</p></FadeUp>
          <FadeUp delay={0.7}>
            <div className="hero-ctas">
              <Magnetic><a href="#contact-form" className="btn primary">{t(ui.hero.start)}</a></Magnetic>
              <Magnetic><a href="#design" className="btn ghost">{t(ui.hero.see)}</a></Magnetic>
            </div>
          </FadeUp>
        </div>
        </div>
        <IntroStrip />
      </motion.div>
    </section>
  )
}

function IntroStrip() {
  const { t } = useLang()
  return (
    <FadeUp className="intro-strip">
      <div className="intro-who">
        <img src={profile.about.photo} alt={t(ui.about.photoAlt)} />
        <div>
          <strong>Natalia Stelluto</strong>
          <span>{t(ui.intro.role)}</span>
        </div>
      </div>
      <p>{t(ui.intro.bio)}</p>
    </FadeUp>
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

const iconProps = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const stepIcons = [
  <svg {...iconProps}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /><path d="M8.5 11h.01M12 11h.01M15.5 11h.01" /></svg>,
  <svg {...iconProps}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>,
  <svg {...iconProps}><path d="m12 19 7-7 3 3-7 7-3-3Z" /><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" /><path d="m2 2 7.6 7.6" /><circle cx="11" cy="11" r="2" /></svg>,
  <svg {...iconProps}><path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1Z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2Z" /><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" /></svg>,
]

const svcIcons = [
  <svg {...iconProps}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>,
  <svg {...iconProps}><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18h2" /></svg>,
  <svg {...iconProps}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="3.5" /><rect x="3" y="14" width="7" height="7" rx="3.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>,
  <svg {...iconProps}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>,
]

function SvcVisual({ i }: { i: number }) {
  if (i === 0) return (
    <div className="sv sv-site"><div className="sv-bar"><i /><i /><i /><span /></div>
      <div className="sv-site-hero"><b /><b className="s" /><em /></div>
      <div className="sv-site-row"><i /><i /><i /></div></div>
  )
  if (i === 1) return (
    <div className="sv sv-app">
      <div className="sv-phone"><span className="notch" /><b className="h" /><i /><i /><i /><em /></div>
      <div className="sv-dash"><b /><div className="bars"><i style={{ height: '40%' }} /><i style={{ height: '70%' }} /><i style={{ height: '55%' }} /><i style={{ height: '90%' }} /><i style={{ height: '65%' }} /></div></div>
    </div>
  )
  if (i === 2) return (
    <div className="sv sv-ds">
      <div className="sw"><i style={{ background: '#B14EFF' }} /><i style={{ background: '#8A2BE2' }} /><i style={{ background: '#E84BFF' }} /><i style={{ background: '#F3F1EA' }} /><i style={{ background: '#16131d' }} /></div>
      <div className="ds-row"><span className="ds-btn">Button</span><span className="ds-btn ghost">Button</span><span className="ds-tg"><i /></span></div>
      <div className="ds-row"><span className="ds-aa">Aa</span><span className="ds-chip">Tag</span><span className="ds-chip">Tag</span><span className="ds-cb">✓</span></div>
    </div>
  )
  return (
    <div className="sv sv-code"><div className="sv-bar"><i /><i /><i /><span>App.tsx</span></div>
      <pre><code><span className="k">export</span> <span className="k">function</span> <span className="f">Hero</span>() {'{'}{'\n'}  <span className="k">return</span> ({'\n'}    &lt;<span className="t">section</span> <span className="a">className</span>=<span className="s">"hero"</span>&gt;{'\n'}      &lt;<span className="t">Title</span> /&gt;{'\n'}    &lt;/<span className="t">section</span>&gt;{'\n'}  ){'\n'}{'}'}<span className="caret" /></code></pre>
    </div>
  )
}

function Services() {
  const { t } = useLang()
  const spot = (e: { currentTarget: HTMLElement; clientX: number; clientY: number }) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <section className="section" id="services">
      <SectionHead index={t(ui.services.index)} title={t(ui.services.title)} kicker={t(ui.services.kicker)} />
      <div className="svc-grid">
        {services.map((sv, i) => (
          <FadeUp key={i} delay={i * 0.08} className="svc">
            <div className="svc-in" onMouseMove={spot}>
              <div className="svc-stage" aria-hidden>
                <span className="svc-num">0{i + 1}</span>
                <SvcVisual i={i} />
              </div>
              <div className="svc-body">
                <div className="svc-head">
                  <span className="svc-icon" aria-hidden>{svcIcons[i]}</span>
                  <h3>{t(sv.title)}</h3>
                </div>
                <p>{t(sv.desc)}</p>
                <ul>{sv.items.map((it, j) => <li key={j}>{t(it)}</li>)}</ul>
                <a href="#contact-form" className="svc-cta" data-service={t(sv.title)}
                  onClick={() => window.dispatchEvent(new CustomEvent('pick-service', { detail: t(sv.title) }))}>{t(ui.services.want).replace(' →', '')}<span aria-hidden>→</span></a>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}


function StepVisual({ i }: { i: number }) {
  const { t } = useLang()
  const P = ui.process
  if (i === 0) return (
    <div className="pv pv-chat">
      <div className="pv-bar"><i /><i /><i /><span>WhatsApp · Nat</span></div>
      <motion.p className="bub in" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>{t(P.chat1)}</motion.p>
      <motion.p className="bub out" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>{t(P.chat2)}</motion.p>
      <motion.p className="bub in" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }}>{t(P.chat3)}</motion.p>
      <motion.span className="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}><b /><b /><b /></motion.span>
    </div>
  )
  if (i === 1) return (
    <div className="pv pv-doc">
      <div className="doc-head"><strong>{t(P.doc)}</strong><span>#2026-014</span></div>
      {[P.scope, P.time, P.price].map((r, k) => (
        <motion.div key={k} className="doc-row" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + k * 0.35 }}>
          <span className="doc-check">✓</span><span>{t(r)}</span>
          <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.35 + k * 0.35, duration: 0.6 }} style={{ width: `${[78, 54, 40][k]}%` }} />
        </motion.div>
      ))}
      <motion.span className="doc-btn" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5 }}>{t(P.approve)} ✓</motion.span>
    </div>
  )
  if (i === 2) return (
    <div className="pv pv-canvas">
      <motion.div className="fr fr-desk" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}><i /><b /><b className="s" /><em /></motion.div>
      <motion.div className="fr fr-phone" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}><i /><b /><b className="s" /><em /></motion.div>
      <motion.div className="pin" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4 }}><span>{t(P.comment)}</span></motion.div>
      <motion.div className="cur" initial={{ x: 40, y: 150, opacity: 0 }} animate={{ x: 150, y: 70, opacity: 1 }} transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
        <svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 2l7 19 2.5-8.5L21 10z" fill="currentColor" /></svg><span>{t(P.you)}</span>
      </motion.div>
    </div>
  )
  return (
    <div className="pv pv-live">
      <div className="pv-bar"><i /><i /><i /><span>seusite.com.br</span></div>
      <div className="live-body">
        <div className="live-hero"><b /><b className="s" /><em /></div>
        <div className="live-grid"><i /><i /><i /></div>
      </div>
      <div className="live-foot">
        <motion.span className="live-prog" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.2, duration: 1.4, ease: 'easeInOut' }} />
        <motion.span className="live-badge" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7 }}><b /> {t(P.live)}</motion.span>
      </div>
    </div>
  )
}

function ProcessShowcase() {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  const DURATION = 5000
  const n = processSteps.length
  useEffect(() => {
    if (paused) return
    const id = setTimeout(() => setActive((a) => (a + 1) % n), DURATION)
    return () => clearTimeout(id)
  }, [active, paused, n])
  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
  const go = (i: number) => { setActive((i + n) % n); setPaused(false) }
  const st = processSteps[active]
  return (
    <FadeUp className="pshow">
      <div className="pshow-list" role="tablist" onMouseLeave={() => { if (canHover()) setPaused(false) }}>
        {processSteps.map((s, i) => (
          <button key={i} type="button" role="tab" aria-selected={active === i} aria-label={t(s.title)} className={`pshow-item ${active === i ? 'on' : ''}`}
            onClick={() => go(i)} onMouseEnter={() => { if (canHover()) { setActive(i); setPaused(true) } }}>
            <span className="pshow-ic" aria-hidden>{stepIcons[i]}</span>
            <span className="pshow-txt">
              <small>{t(ui.process.step)} 0{i + 1}</small>
              <strong>{t(s.title)}</strong>
              <span className="pshow-desc">{t(s.desc)}</span>
              <span className="pshow-gets">{t(ui.process.gets)}: <b>{t(s.gets)}</b></span>
            </span>
            <span className="pshow-prog" aria-hidden>
              {active === i && <i key={`${i}-${paused}`} className={paused ? 'full' : ''} style={{ animationDuration: `${DURATION}ms` }} />}
            </span>
          </button>
        ))}
      </div>
      <div className="pshow-detail" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
            <small>{t(ui.process.step)} 0{active + 1} / 0{n}</small>
            <strong>{t(st.title)}</strong>
            <p>{t(st.desc)}</p>
            <span className="pshow-gets">{t(ui.process.gets)}: <b>{t(st.gets)}</b></span>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="pshow-stage"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => { if (touchX.current === null) return; const dx = e.changedTouches[0].clientX - touchX.current; touchX.current = null; if (Math.abs(dx) > 45) go(active + (dx < 0 ? 1 : -1)) }}>
        <span className="pshow-num" aria-hidden>0{active + 1}</span>
        <AnimatePresence mode="wait">
          <motion.div key={active} className="pshow-visual" initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
            <StepVisual i={active} />
          </motion.div>
        </AnimatePresence>
        <div className="pshow-nav">
          <button type="button" aria-label="←" onClick={() => go(active - 1)}>←</button>
          <button type="button" aria-label="→" onClick={() => go(active + 1)}>→</button>
        </div>
      </div>
    </FadeUp>
  )
}

function Process() {
  const { t } = useLang()
  return (
    <section className="section process" id="process">
      <SectionHead index={t(ui.process.index)} title={t(ui.process.title)} kicker={t(ui.process.kicker)} />
      <ProcessShowcase />
    </section>
  )
}

function CtaBand() {
  const { t } = useLang()
  return (
    <section className="cta-band">
      <FadeUp>
        <h2>{t(ui.band.title)}</h2>
        <div className="cta-band-btns">
          <Magnetic><a href={profile.links.whatsapp} target="_blank" rel="noreferrer" className="btn wa cta-btn"><WaIcon /> WhatsApp</a></Magnetic>
          <Magnetic><a href="#contact-form" className="btn cta-btn cta-outline">{t(ui.band.start)}</a></Magnetic>
        </div>
      </FadeUp>
    </section>
  )
}

function Faq() {
  const { t } = useLang()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section" id="faq">
      <div className="faq-wrap">
      <div className="section-head faq-head"><span className="mono">{t(ui.faq.index)}</span><h2><SplitReveal text={t(ui.faq.title)} /></h2>
        <FadeUp><p>{t(ui.faq.more)}</p></FadeUp>
        <FadeUp><a href="#contact-form" className="btn ghost">{t(ui.nav.cta)} →</a></FadeUp>
      </div>
      <div className="faq">
        {faqs.map((f, i) => (
          <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              <span>{t(f.q)}</span><i aria-hidden>{open === i ? '−' : '+'}</i>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                  <p>{t(f.a)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      </div>
    </section>
  )
}

function DesignWork() {
  const { t } = useLang()
  return (
    <section className="section" id="design">
      <SectionHead index={t(ui.design.index)} title={t(ui.design.title)} kicker={t(ui.design.kicker)} />
      <div className="design-grid">
        {designProjects.filter((p) => !p.hidden).map((p, i) => <DesignCard key={t(p.title)} p={p} i={i} wide={false} />)}
      </div>
      <FadeUp className="center">
        <Magnetic><a href={profile.links.figma} target="_blank" rel="noreferrer" className="btn ghost">{t(ui.design.all)}</a></Magnetic>
      </FadeUp>
    </section>
  )
}

function CodeWork() {
  const { t } = useLang()
  const ALL = '__all'
  const [active, setActive] = useState<number | null>(null)
  const stacks = [ALL, ...Array.from(new Set(codeProjects.flatMap((p) => p.stack[0])))]
  const [filter, setFilter] = useState(ALL)
  const [more, setMore] = useState(false)
  const byStack = codeProjects.filter((p) => filter === ALL || p.stack[0] === filter)
  // Em "Todos", mostra só os destaques até a pessoa pedir o resto
  const list = filter === ALL && !more ? byStack.filter((p) => p.featured) : byStack
  const hiddenCount = byStack.length - list.length
  return (
    <section className="section dark" id="code">
      <SectionHead index={t(ui.code.index)} title={t(ui.code.title)} kicker={t(ui.code.kicker)} />
      <div className="filters">
        {stacks.map((s) => (
          <button key={s} type="button" aria-pressed={filter === s} className={`chip ${filter === s ? 'on' : ''}`} onClick={() => setFilter(s)}>
            {filter === s && <motion.span layoutId="chip-bg" className="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span>{s === ALL ? t(ui.code.all) : s}</span>
          </button>
        ))}
      </div>
      <motion.ul className="code-list" layout onPointerLeave={() => setActive(null)}>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.repo}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: active === null || active === i ? 1 : 0.35, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease }}
              onPointerEnter={() => setActive(i)}
            >
              <a href={p.repo} target="_blank" rel="noreferrer" data-cursor="Repo" className={p.demo ? 'has-live' : undefined}>
                <span className="mono year">{p.year}</span>
                <span className="code-name">{t(p.name)}</span>
                <span className="code-desc">{t(p.description)}</span>
                <span className="code-stack">{p.stack.map((s) => <em key={s}>{s}</em>)}</span>
                <span className="arrow">↗</span>
              </a>
              {p.demo && <a className="code-live" href={p.demo} target="_blank" rel="noreferrer" data-track={`ao-vivo/${p.repo.split('/').pop()}`}><i aria-hidden /> {t(ui.code.live)}</a>}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {hiddenCount > 0 && (
        <div className="center">
          <button type="button" className="btn ghost" onClick={() => setMore(true)}>{t(ui.code.more)} ({hiddenCount}) ↓</button>
        </div>
      )}
    </section>
  )
}

function About() {
  const { t, lang } = useLang()
  const [p1, , p3] = profile.about.paragraphs
  return (
    <section className="section" id="about">
      <div className="bento">
        <FadeUp className="b-card b-photo">
          <div className="b-photo-frame"><img src="nat-3-hd.webp" alt={t(ui.about.photoAlt)} loading="lazy" decoding="async" onError={(e) => { e.currentTarget.src = profile.about.photo }} /></div>
          <span className="b-spark s1" aria-hidden>✦</span><span className="b-spark s2" aria-hidden>✦</span><span className="b-spark s3" aria-hidden>✦</span>
          <div className="b-photo-cap">
            <div className="b-cap-txt">
              <strong>Natalia Stelluto</strong>
              <span>{profile.role}</span>
            </div>
            <div className="b-cap-soc">
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.5-2.25 3.1V21H9z" /></svg></a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z" /></svg></a>
              <a href={profile.links.figma} target="_blank" rel="noreferrer" aria-label="Figma"><svg viewBox="0 0 24 24"><path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 010-6.5zM12 2h3.5a3.25 3.25 0 010 6.5H12zM8.5 8.5H12V15H8.5a3.25 3.25 0 010-6.5zM15.5 8.5a3.25 3.25 0 110 6.5 3.25 3.25 0 010-6.5zM8.5 15H12v3.25A3.25 3.25 0 118.5 15z" /></svg></a>
            </div>
          </div>
        </FadeUp>

        <FadeUp className="b-card b-intro" delay={0.05}>
          <span className="mono">{t(ui.about.index)}</span>
          <h2>{(() => { const w = t(profile.about.headline).split(' '); return <>{w.slice(0, -4).join(' ')} <span className="b-hl">{w.slice(-4).join(' ')}</span></> })()}</h2>
          <p>{t(p1)}</p>
          <p>{t(p3)}</p>
          <ul className="b-creds">
            <li><svg viewBox="0 0 24 24" aria-hidden><path d="M12 3l9 5-9 5-9-5 9-5zM6 10.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-5.5" /></svg>{t(ui.about.cred1)}</li>
            <li><svg viewBox="0 0 24 24" aria-hidden><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>{t(ui.about.cred2)}</li>
            <li><svg viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></svg>{t(ui.about.cred3)}</li>
          </ul>
        </FadeUp>

        {profile.about.stats.map((st, i) => (
          <FadeUp key={i} delay={0.1 + i * 0.08} className={`b-card b-stat b-stat-${i}`}>
            <strong><span className="stat-plus">+</span><CountUp to={st.value} />{st.suffix}</strong>
            <span>{t(st.label)}</span>
          </FadeUp>
        ))}

        <FadeUp className="b-foot" delay={0.1}>
          <div className="b-skillline">
            <div className="b-skillside">
              <span className="b-label">{t(ui.about.skills)}</span>
              <Magnetic><a href={cvUrl(lang)} download className="btn primary">{t(ui.hero.cv)} ↓</a></Magnetic>
            </div>
            <p>
              {profile.skills.map((sk, i) => (
                <span key={t(sk)}><span className="sk">{t(sk)}{i < profile.skills.length - 1 && <i aria-hidden className="sk-dot" />}</span>{' '}</span>
              ))}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

function Testimonials() {
  const { t } = useLang()
  if (!testimonials.length && !clients.length) return null
  return (
    <section className="section" id="testimonials">
      <SectionHead index={t(ui.testimonials.index)} title={t(ui.testimonials.title)} kicker={t(ui.testimonials.kicker)} />
      {clients.length > 0 && (
        <ul className="clients" aria-label={t(ui.testimonials.clients)}>
          {clients.map((c) => <li key={c.name}>{c.logo ? <img src={c.logo} alt={c.name} loading="lazy" /> : c.name}</li>)}
        </ul>
      )}
      {testimonials.length > 0 && (
        <div className="quotes">
          {testimonials.map((q, i) => (
            <FadeUp key={i} delay={i * 0.08} className="quote">
              <blockquote>“{t(q.quote)}”</blockquote>
              <div className="quote-by">
                {q.photo && <img src={q.photo} alt="" loading="lazy" />}
                <span><strong>{q.name}</strong>{t(q.role)}</span>
              </div>
            </FadeUp>
          ))}
        </div>
      )}
    </section>
  )
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now(), dur = 1400
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur)
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{n}</span>
}

function WaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.7-.3Z"/>
    </svg>
  )
}

function ContactForm() {
  const { t } = useLang()
  const [email, setEmail] = useState('')
  const [desc, setDesc] = useState('')
  useEffect(() => {
    const onPick = (e: Event) => setDesc((d) => d || `${(e as CustomEvent<string>).detail}: `)
    window.addEventListener('pick-service', onPick)
    return () => window.removeEventListener('pick-service', onPick)
  }, [])
  // Envio real pelo FormSubmit (grátis, sem servidor). O 1º envio manda um e-mail de ativação para a Nat.
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Tempo limite: se o serviço não responder em 30 s, mostra erro em vez de travar
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 30000)
    try {
      const key = profile.web3formsKey
      const res = key
        ? await fetch('https://api.web3forms.com/submit', {
            method: 'POST', signal: ctrl.signal,
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ access_key: key, subject: `${t(ui.contact.formSubject)} — ${email}`, from_name: 'Site Stelluto Design', email, replyto: email, message: desc }),
          })
        : await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
            method: 'POST', signal: ctrl.signal,
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ email, mensagem: desc, _replyto: email, _subject: `${t(ui.contact.formSubject)} — ${email}`, _template: 'table', _captcha: 'false' }),
          })
      const data = await res.json().catch(() => ({}))
      // Considera enviado quando o serviço responde OK e não diz explicitamente que falhou
      if (res.ok && String(data.success) !== 'false') {
        setStatus('ok'); setEmail(''); setDesc('')
      } else setStatus('error')
    } catch {
      setStatus('error')
    } finally {
      clearTimeout(timer)
    }
  }

  const waText = encodeURIComponent(desc ? `${t(ui.contact.formHello)} ${desc}` : t(ui.contact.formHello))
  return (
    <FadeUp>
      <form className="cform" id="contact-form" onSubmit={onSubmit}>
        <p className="cform-sub">{t(ui.contact.formSub)}</p>
        <label className="sr-only" htmlFor="cf-email">{t(ui.contact.formEmail)}</label>
        <input id="cf-email" type="email" required placeholder={t(ui.contact.formEmail)} value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="sr-only" htmlFor="cf-desc">{t(ui.contact.formDesc)}</label>
        <textarea id="cf-desc" required rows={4} placeholder={t(ui.contact.formDesc)} value={desc} onChange={(e) => setDesc(e.target.value)} />
        <button type="submit" className="cform-send" disabled={status === 'sending'}>{status === 'sending' ? t(ui.contact.formSending) : t(ui.contact.formSend)}</button>
        <AnimatePresence>
          {(status === 'ok' || status === 'error') && (
            <motion.p key={status} role="status" className={`cform-msg ${status}`} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {status === 'ok' ? t(ui.contact.formOk) : t(ui.contact.formErr)}
            </motion.p>
          )}
        </AnimatePresence>
        <div className="cform-or"><span>{t(ui.contact.formOr)}</span></div>
        <a className="cform-wa" href={`${profile.links.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer"><WaIcon /> {t(ui.contact.formWa)}</a>
      </form>
    </FadeUp>
  )
}

function Contact() {
  const { t } = useLang()
  return (
    <section className="contact" id="contact">
      <div className="contact-grid">
      <div className="contact-left">
      <span className="mono">{t(ui.contact.index)}</span>
      <h2 className="contact-title">
        <SplitReveal text={t(ui.contact.l1)} />
        <br />
        <SplitReveal text={t(ui.contact.l2)} className="serif" delay={0.15} />
      </h2>
      <FadeUp><p className="contact-sub">{t(ui.contact.formTitle)}</p></FadeUp>
      <div className="contact-links">
        {profile.socials.map((s) => (
          <Magnetic key={s.label}><a className="btn ghost" href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a></Magnetic>
        ))}
      </div>
      </div>
      <ContactForm />
      </div>
      <footer className="footer">
        <a href="#top" className="footer-logo" aria-label="Stelluto Design"><LogoMark size={40} dot="#B14EFF" /><Wordmark /></a>
        <div className="footer-co">
          <strong>{profile.name} · CNPJ {profile.cnpj}</strong>
          <span className="footer-loc"><BrFlag /> {t(ui.contact.location)}</span>
        </div>
        <span className="footer-copy">© {new Date().getFullYear()} {profile.name}. {t(ui.contact.rights)}</span>
      </footer>
    </section>
  )
}

function Site() {
  const { lang } = useLang()
  // Tela de abertura só na primeira visita da sessão (e nunca para quem prefere menos movimento)
  const [loading, setLoading] = useState(() => {
    try {
      if (sessionStorage.getItem('seen') || window.matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash.startsWith('#/')) return false
      sessionStorage.setItem('seen', '1')
    } catch { return false }
    return true
  })
  useEffect(() => { initAnalytics() }, [])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    setLenis(lenis)
    let id = 0
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      const href = a?.getAttribute('href')
      // Links "#/projeto/..." abrem o estudo de caso; os demais rolam suavemente até a seção
      if (!href || href.startsWith('#/') || href === '#') return
      e.preventDefault()
      lockScroll(false)
      lenis.scrollTo(href, { offset: -20 })
    }
    document.addEventListener('click', onClick)
    return () => { cancelAnimationFrame(id); setLenis(null); lenis.destroy(); document.removeEventListener('click', onClick) }
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader done={() => setLoading(false)} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav />
      {!loading && (
        <main key={lang}>
          <Hero />
          <DesignWork />
          <CodeWork />
          <Services />
          <Process />
          <CtaBand />
          <About />
          <Testimonials />
          <Faq />
          <Contact />
        </main>
      )}
      {!loading && <Floating />}
      {!loading && <CaseModal />}
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  )
}
