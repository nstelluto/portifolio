import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { cases } from '../data/cases'
import { designProjects } from '../data/content'
import { useLang, type T } from '../i18n'
import { lockScroll } from '../lib/scroll'
import { track } from '../lib/track'

const ease = [0.16, 1, 0.3, 1] as const
const PREFIX = '#/projeto/'
export const caseHref = (slug: string) => `${PREFIX}${slug}`

const txt = {
  close: { pt: 'Fechar', en: 'Close', es: 'Cerrar' },
  challenge: { pt: 'O desafio', en: 'The challenge', es: 'El desafío' },
  process: { pt: 'Como cheguei lá', en: 'How I got there', es: 'Cómo llegué' },
  result: { pt: 'Resultado', en: 'Result', es: 'Resultado' },
  delivered: { pt: 'O que foi entregue', en: 'What was delivered', es: 'Qué se entregó' },
  about: { pt: 'Sobre o projeto', en: 'About the project', es: 'Sobre el proyecto' },
  live: { pt: 'Ver site no ar ↗', en: 'See it live ↗', es: 'Ver sitio en línea ↗' },
  figma: { pt: 'Ver no Figma ↗', en: 'View on Figma ↗', es: 'Ver en Figma ↗' },
  next: { pt: 'Próximo projeto →', en: 'Next project →', es: 'Siguiente proyecto →' },
  cta: { pt: 'Quero um projeto assim', en: 'I want a project like this', es: 'Quiero un proyecto así' },
} satisfies Record<string, T>

const visible = () => designProjects.filter((p) => !p.hidden)

function slugFromHash() {
  return location.hash.startsWith(PREFIX) ? decodeURIComponent(location.hash.slice(PREFIX.length)) : null
}

/** Estudo de caso aberto por link (#/projeto/slug): dá para compartilhar o link de cada projeto. */
export default function CaseModal() {
  const { t } = useLang()
  const [slug, setSlug] = useState<string | null>(slugFromHash)
  const box = useRef<HTMLDivElement>(null)
  const back = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const on = () => setSlug(slugFromHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const list = visible()
  const idx = list.findIndex((p) => p.slug === slug)
  const p = idx >= 0 ? list[idx] : null
  const open = !!p

  const close = () => {
    history.replaceState(null, '', location.pathname + location.search)
    setSlug(null)
  }

  useEffect(() => {
    if (!open) return
    back.current = document.activeElement as HTMLElement
    lockScroll(true)
    track(`projeto/${slug}`)
    box.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      // Mantém o foco do teclado dentro do modal
      if (e.key === 'Tab' && box.current) {
        const f = box.current.querySelectorAll<HTMLElement>('a[href], button')
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); lockScroll(false); back.current?.focus?.() }
  }, [open, slug])

  useEffect(() => { box.current?.scrollTo({ top: 0 }) }, [slug])

  const cs = p ? cases[p.slug] ?? {} : {}
  const next = list[(idx + 1) % list.length]
  const isFigma = p?.url.includes('figma.com')
  const live = cs.live ?? (p && !isFigma ? p.url : undefined)

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="case-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
          onClick={(e) => { if (e.target === e.currentTarget) close() }}>
          <motion.div ref={box} className="case" role="dialog" aria-modal="true" aria-labelledby="case-title" tabIndex={-1} data-lenis-prevent
            initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.5, ease }}>
            <button type="button" className="case-x" onClick={close} aria-label={t(txt.close)}>×</button>

            <header className="case-head">
              <span className="pill">{t(p.category)}</span>
              <h2 id="case-title">{t(p.title)}</h2>
            </header>

            <div className="case-media" style={{ background: `linear-gradient(135deg, ${p.palette[0]}, ${p.palette[1]})` }}>
              {p.video
                ? <video src={p.video} poster={p.poster} autoPlay muted loop playsInline aria-label={t(p.title)} />
                : p.cover && <img src={p.cover} alt={t(p.title)} />}
            </div>

            <div className="case-body">
              <div className="case-main">
                <section><h3>{t(txt.about)}</h3><p>{t(p.description)}</p></section>
                {cs.challenge && <section><h3>{t(txt.challenge)}</h3><p>{t(cs.challenge)}</p></section>}
                {cs.process && <section><h3>{t(txt.process)}</h3><p>{t(cs.process)}</p></section>}
                {cs.result && <section><h3>{t(txt.result)}</h3><p>{t(cs.result)}</p></section>}
              </div>
              <aside className="case-side">
                {cs.deliverables?.length ? (
                  <>
                    <h3>{t(txt.delivered)}</h3>
                    <ul>{cs.deliverables.map((x, i) => <li key={i}>{t(x)}</li>)}</ul>
                  </>
                ) : null}
                <div className="case-links">
                  {live && <a className="btn primary" href={live} target="_blank" rel="noreferrer">{t(txt.live)}</a>}
                  {isFigma && <a className="btn ghost" href={p.url} target="_blank" rel="noreferrer">{t(txt.figma)}</a>}
                </div>
              </aside>
            </div>

            {cs.gallery?.map((src) => <img key={src} className="case-shot" src={src} alt={t(p.title)} loading="lazy" />)}

            <footer className="case-foot">
              <a href="#contact-form" className="btn primary" onClick={close}>{t(txt.cta)} →</a>
              {next && next.slug !== p.slug && <a href={caseHref(next.slug)} className="case-next">{t(txt.next)} <strong>{t(next.title)}</strong></a>}
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
