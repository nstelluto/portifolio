import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { useLang } from '../i18n'

const txt = {
  hello: { pt: 'Oi! 👋 Vamos conversar?', en: "Hi! 👋 Let's talk?", es: '¡Hola! 👋 ¿Hablamos?' },
  sub: { pt: 'Respondo em até 24h, no horário de Brasília (UTC−3).', en: 'I reply within 24h, Brasília time (UTC−3).', es: 'Respondo en hasta 24h, hora de Brasilia (UTC−3).' },
  email: { pt: 'Mandar um e-mail', en: 'Send an email', es: 'Enviar un email' },
  open: { pt: 'Abrir chat de contato', en: 'Open contact chat', es: 'Abrir chat de contacto' },
  close: { pt: 'Fechar', en: 'Close', es: 'Cerrar' },
  top: { pt: 'Voltar ao topo', en: 'Back to top', es: 'Volver arriba' },
}

export default function Floating() {
  const { t } = useLang()
  const { scrollY, scrollYProgress } = useScroll()
  const ring = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const [show, setShow] = useState(false)
  const [open, setOpen] = useState(false)
  const panel = useRef<HTMLDivElement>(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    // Some quando o rodapé aparece, para não cobrir o copyright
    const f = document.querySelector('.footer')
    const footerVisible = !!f && f.getBoundingClientRect().top < window.innerHeight - 8
    setShow(y > 500 && !footerVisible)
  })
  useEffect(() => { if (!show) setOpen(false) }, [show])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: PointerEvent) => { if (panel.current && !panel.current.contains(e.target as Node)) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown) }
  }, [open])

  const links = [
    { label: 'WhatsApp', url: profile.links.whatsapp },
    { label: 'LinkedIn', url: profile.links.linkedin },
    { label: 'Instagram', url: profile.socials.find((s) => s.label === 'Instagram')?.url ?? '' },
  ]

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="floating" ref={panel}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}>
          <AnimatePresence>
            {open && (
              <motion.div className="chat-panel" role="dialog" aria-label={t(txt.open)}
                initial={{ opacity: 0, y: 16, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}>
                <div className="chat-head">
                  <img src={profile.about.photo} alt="" />
                  <div>
                    <strong>{profile.name}</strong>
                    <span><i className="online" /> UI/UX · Brasil</span>
                  </div>
                  <button className="chat-x" onClick={() => setOpen(false)} aria-label={t(txt.close)}>×</button>
                </div>
                <motion.div className="bubble" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
                  <p>{t(txt.hello)}</p>
                  <small>{t(txt.sub)}</small>
                </motion.div>
                <div className="chat-actions">
                  <a className="chat-main" href={`mailto:${profile.email}`}>✉ {t(txt.email)}</a>
                  {links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
                </div>
                <span className="chat-mail">{profile.email}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <a href="#top" className="fab fab-top" aria-label={t(txt.top)} title={t(txt.top)}>
            <svg viewBox="0 0 48 48" className="fab-ring" aria-hidden>
              <circle cx="24" cy="24" r="21" className="ring-bg" />
              <motion.circle cx="24" cy="24" r="21" className="ring-fg" style={{ pathLength: ring }} />
            </svg>
            <span aria-hidden>↑</span>
          </a>

          <button className={`fab fab-chat ${open ? 'is-open' : ''}`} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={t(txt.open)}>
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>×</motion.span>
              ) : (
                <motion.svg key="c" viewBox="0 0 24 24" width="24" height="24" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} aria-hidden>
                  <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="currentColor" />
                  <circle cx="8.5" cy="9.5" r="1.2" fill="#0b0b0f" /><circle cx="12" cy="9.5" r="1.2" fill="#0b0b0f" /><circle cx="15.5" cy="9.5" r="1.2" fill="#0b0b0f" />
                </motion.svg>
              )}
            </AnimatePresence>
            {!open && <span className="fab-ping" aria-hidden />}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
