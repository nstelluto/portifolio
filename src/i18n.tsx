import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export const langs = [
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Español' },
] as const
export type Lang = (typeof langs)[number]['code']
/** Texto traduzido: um valor por idioma */
export type T = Record<Lang, string>
export type Text = string | T

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'pt', setLang: () => {} })

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang') as Lang | null
    if (saved && langs.some((l) => l.code === saved)) return saved
  } catch { /* ignore */ }
  const nav = (navigator.language || 'pt').slice(0, 2)
  return (langs.some((l) => l.code === nav) ? nav : 'pt') as Lang
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang
    try { localStorage.setItem('lang', lang) } catch { /* ignore */ }
  }, [lang])
  return <Ctx.Provider value={{ lang, setLang: setLangState }}>{children}</Ctx.Provider>
}

export function useLang() {
  const { lang, setLang } = useContext(Ctx)
  const t = (x: Text) => (typeof x === 'string' ? x : x[lang])
  return { lang, setLang, t }
}

/** Textos fixos da interface */
export const ui = {
  nav: {
    design: { pt: 'Design', en: 'Design', es: 'Diseño' },
    code: { pt: 'Código', en: 'Code', es: 'Código' },
    about: { pt: 'Sobre', en: 'About', es: 'Sobre mí' },
    contact: { pt: 'Contato', en: 'Contact', es: 'Contacto' },
    cta: { pt: 'Vamos conversar', en: "Let's talk", es: 'Hablemos' },
  },
  hero: {
    cv: { pt: 'Baixar CV', en: 'Download CV', es: 'Descargar CV (EN)' },
    eyebrow: { pt: 'Do Brasil para o mundo · aberta a vagas remotas e internacionais', en: 'Based in Brazil · open to remote & international roles', es: 'Desde Brasil para el mundo · abierta a vacantes remotas e internacionales' },
    l1: { pt: 'Design que', en: 'Design that', es: 'Diseño que' },
    l2: { pt: 'ganha vida', en: 'comes alive', es: 'cobra vida' },
    l3: { pt: 'em código.', en: 'in code.', es: 'en código.' },
    sub: { pt: 'Designer brasileira de UI/UX e desenvolvedora front-end. Desenho interfaces que as pessoas entendem e construo o código que as faz funcionar.', en: 'Brazilian UI/UX designer and front-end developer. I design interfaces people understand and build the code that makes them work.', es: 'Diseñadora UI/UX y desarrolladora front-end brasileña. Diseño interfaces que las personas entienden y construyo el código que las hace funcionar.' },
    see: { pt: 'Ver projetos ↓', en: 'See projects ↓', es: 'Ver proyectos ↓' },
  },
  design: {
    index: { pt: '(01) — Design', en: '(01) — Design', es: '(01) — Diseño' },
    title: { pt: 'Projetos de UI/UX', en: 'UI/UX projects', es: 'Proyectos de UI/UX' },
    kicker: { pt: 'Interfaces, sistemas e protótipos criados no Figma.', en: 'Interfaces, systems and prototypes designed in Figma.', es: 'Interfaces, sistemas y prototipos creados en Figma.' },
    all: { pt: 'Ver tudo na Figma Community ↗', en: 'See all on Figma Community ↗', es: 'Ver todo en Figma Community ↗' },
    view: { pt: 'Ver', en: 'View', es: 'Ver' },
  },
  code: {
    index: { pt: '(02) — Código', en: '(02) — Code', es: '(02) — Código' },
    title: { pt: 'Projetos de programação', en: 'Development projects', es: 'Proyectos de programación' },
    kicker: { pt: 'Apps web e mobile que desenhei e desenvolvi de ponta a ponta.', en: 'Web and mobile apps I designed and built end to end.', es: 'Apps web y móviles que diseñé y desarrollé de principio a fin.' },
    all: { pt: 'Todos', en: 'All', es: 'Todos' },
  },
  about: {
    index: { pt: '(03) — Sobre', en: '(03) — About', es: '(03) — Sobre mí' },
    photoAlt: { pt: 'Foto de Nat Stelluto', en: 'Photo of Nat Stelluto', es: 'Foto de Nat Stelluto' },
    hi: { pt: 'Oi!', en: 'Hi!', es: '¡Hola!' },
    from: { pt: 'Brasil', en: 'Brazil', es: 'Brasil' },
  },
  contact: {
    index: { pt: '(04) — Contato', en: '(04) — Contact', es: '(04) — Contacto' },
    l1: { pt: 'Vamos criar', en: "Let's create", es: 'Creemos' },
    l2: { pt: 'algo incrível?', en: 'something great?', es: 'algo increíble?' },
    location: { pt: 'Brasil · Horário de Brasília (UTC−3)', en: 'Brazil · Brasília time (UTC−3)', es: 'Brasil · Hora de Brasilia (UTC−3)' },
    top: { pt: 'Voltar ao topo ↑', en: 'Back to top ↑', es: 'Volver arriba ↑' },
    formTitle: { pt: 'Me conte sobre o seu projeto', en: 'Tell me about your project', es: 'Cuéntame sobre tu proyecto' },
    formSub: { pt: 'Conte o que você deseja criar ou melhorar e eu retorno o mais breve possível.', en: "Tell me what you'd like to create or improve and I'll get back to you as soon as possible.", es: 'Cuéntame qué quieres crear o mejorar y te responderé lo antes posible.' },
    formEmail: { pt: 'Seu e-mail', en: 'Your email', es: 'Tu correo' },
    formDesc: { pt: 'Faça uma breve descrição do seu projeto', en: 'Briefly describe your project', es: 'Describe brevemente tu proyecto' },
    formSend: { pt: 'Enviar por e-mail', en: 'Send by email', es: 'Enviar por correo' },
    formOr: { pt: 'ou', en: 'or', es: 'o' },
    formWa: { pt: 'Falar pelo WhatsApp', en: 'Chat on WhatsApp', es: 'Hablar por WhatsApp' },
    formSubject: { pt: 'Novo projeto pelo portfólio', en: 'New project from your portfolio', es: 'Nuevo proyecto desde el portafolio' },
    formHello: { pt: 'Olá! Vim pelo seu portfólio.', en: 'Hi! I found you through your portfolio.', es: '¡Hola! Llegué por tu portafolio.' },
    formReply: { pt: 'Meu e-mail para resposta', en: 'My email for your reply', es: 'Mi correo para responder' },
  },
} satisfies Record<string, Record<string, T>>
