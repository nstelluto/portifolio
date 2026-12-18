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
    services: { pt: 'Serviços', en: 'Services', es: 'Servicios' },
    design: { pt: 'Projetos', en: 'Work', es: 'Proyectos' },
    code: { pt: 'Código', en: 'Code', es: 'Código' },
    about: { pt: 'Sobre', en: 'About', es: 'Sobre mí' },
    contact: { pt: 'Contato', en: 'Contact', es: 'Contacto' },
    cta: { pt: 'Solicitar orçamento', en: 'Get a quote', es: 'Pedir presupuesto' },
    menu: { pt: 'Abrir menu', en: 'Open menu', es: 'Abrir menú' },
    close: { pt: 'Fechar menu', en: 'Close menu', es: 'Cerrar menú' },
  },
  hero: {
    cv: { pt: 'Baixar CV', en: 'Download CV', es: 'Descargar CV (EN)' },
    eyebrow: { pt: 'Natalia Stelluto · UI/UX designer e dev front-end · do Brasil para o mundo', en: 'Natalia Stelluto · UI/UX designer & front-end dev · from Brazil, working worldwide', es: 'Natalia Stelluto · diseñadora UI/UX y dev front-end · desde Brasil para todo el mundo' },
    l1: { pt: 'Design e código', en: 'Custom design', es: 'Diseño y código' },
    l2: { pt: 'sob medida', en: 'and code', es: 'a medida' },
    l3: { pt: 'para web e apps.', en: 'for web & apps.', es: 'para web y apps.' },
    sub: { pt: 'Soluções que transformam necessidades de negócio em experiências claras, intuitivas e com personalidade.', en: 'Solutions that turn business needs into clear, intuitive experiences with personality.', es: 'Soluciones que transforman necesidades de negocio en experiencias claras, intuitivas y con personalidad.' },
    start: { pt: 'Começar meu projeto →', en: 'Start my project →', es: 'Empezar mi proyecto →' },
    see: { pt: 'Ver projetos ↓', en: 'See my work ↓', es: 'Ver proyectos ↓' },
  },
  intro: {
    role: { pt: 'UI/UX Designer e Front-end', en: 'UI/UX Designer & Front-end', es: 'Diseñadora UI/UX y Front-end' },
    bio: { pt: 'Sou designer e desenvolvedora front-end há mais de 10 anos, criando produtos digitais do conceito ao código.', en: "I've been a designer and front-end developer for over 10 years, building digital products from concept to code.", es: 'Soy diseñadora y desarrolladora front-end hace más de 10 años, creando productos digitales del concepto al código.' },
  },
  design: {
    index: { pt: '(01) — Projetos', en: '(01) — Work', es: '(01) — Proyectos' },
    title: { pt: 'Projetos que criei', en: 'Selected work', es: 'Proyectos que creé' },
    kicker: { pt: 'Sites, plataformas e apps desenhados para empresas reais. O seu pode ser o próximo.', en: 'Websites, platforms and apps designed for real businesses. Yours could be next.', es: 'Sitios, plataformas y apps diseñados para empresas reales. El tuyo puede ser el próximo.' },
    all: { pt: 'Ver tudo na Figma Community ↗', en: 'See all on Figma Community ↗', es: 'Ver todo en Figma Community ↗' },
    view: { pt: 'Ver', en: 'View', es: 'Ver' },
  },
  code: {
    index: { pt: '(02) — Código', en: '(02) — Code', es: '(02) — Código' },
    title: { pt: 'Do design ao código', en: 'From design to code', es: 'Del diseño al código' },
    kicker: { pt: 'Eu também programo: apps web e mobile construídos de ponta a ponta.', en: 'I build them too: web and mobile apps developed end to end.', es: 'También programo: apps web y móviles construidas de principio a fin.' },
    all: { pt: 'Todos', en: 'All', es: 'Todos' },
    live: { pt: 'Ao vivo', en: 'Live', es: 'En vivo' },
    more: { pt: 'Ver mais projetos', en: 'See more projects', es: 'Ver más proyectos' },
  },
  about: {
    index: { pt: '(05) — Sobre', en: '(05) — About', es: '(05) — Sobre mí' },
    photoAlt: { pt: 'Foto de Nat Stelluto', en: 'Photo of Nat Stelluto', es: 'Foto de Nat Stelluto' },
    hi: { pt: 'Oi!', en: 'Hi!', es: '¡Hola!' },
    from: { pt: 'Brasil', en: 'Brazil', es: 'Brasil' },
    sticker: { pt: 'UI/UX DESIGN • FRONT-END • DESDE 2019 • ', en: 'UI/UX DESIGN • FRONT-END • SINCE 2019 • ', es: 'DISEÑO UI/UX • FRONT-END • DESDE 2019 • ' },
    cred1: { pt: 'Certificação Google UX Design', en: 'Google UX Design Certificate', es: 'Certificación Google UX Design' },
    cred2: { pt: 'Tecnóloga em Sistemas para Internet', en: 'Internet Systems Technologist', es: 'Tecnóloga en Sistemas para Internet' },
    cred3: { pt: 'Remoto · Brasil e exterior', en: 'Remote · Brazil & worldwide', es: 'Remoto · Brasil y exterior' },
    skills: { pt: 'Ferramentas e habilidades', en: 'Tools & skills', es: 'Herramientas y habilidades' },
  },
  contact: {
    index: { pt: '(08) — Contato', en: '(08) — Contact', es: '(08) — Contacto' },
    l1: { pt: 'Vamos criar', en: "Let's build", es: 'Creemos' },
    l2: { pt: 'seu projeto?', en: 'your project?', es: 'tu proyecto?' },
    location: { pt: 'Brasil · Horário de Brasília (UTC−3)', en: 'Brazil · Brasília time (UTC−3)', es: 'Brasil · Hora de Brasilia (UTC−3)' },
    rights: { pt: 'Todos os direitos reservados.', en: 'All rights reserved.', es: 'Todos los derechos reservados.' },
    top: { pt: 'Voltar ao topo ↑', en: 'Back to top ↑', es: 'Volver arriba ↑' },
    formTitle: { pt: 'Peça seu orçamento sem compromisso', en: 'Get a free, no-obligation quote', es: 'Pide tu presupuesto sin compromiso' },
    formSub: { pt: 'Conte o que você quer criar ou melhorar. Respondo em até 24 horas úteis com os próximos passos.', en: "Tell me what you'd like to create or improve. I reply within one business day with next steps.", es: 'Cuéntame qué quieres crear o mejorar. Respondo en hasta 24 horas hábiles con los próximos pasos.' },
    formEmail: { pt: 'Seu e-mail', en: 'Your email', es: 'Tu correo' },
    formDesc: { pt: 'Faça uma breve descrição do seu projeto', en: 'Briefly describe your project', es: 'Describe brevemente tu proyecto' },
    formSend: { pt: 'Enviar por e-mail', en: 'Send by email', es: 'Enviar por correo' },
    formSending: { pt: 'Enviando…', en: 'Sending…', es: 'Enviando…' },
    formOk: { pt: '✓ Mensagem enviada! Respondo em até 24 horas úteis.', en: '✓ Message sent! I will reply within one business day.', es: '✓ ¡Mensaje enviado! Respondo en hasta 24 horas hábiles.' },
    formErr: { pt: 'Não foi possível enviar agora. Tente de novo ou fale comigo pelo WhatsApp abaixo.', en: "The message couldn't be sent right now. Try again or reach me on WhatsApp below.", es: 'No se pudo enviar ahora. Inténtalo de nuevo o escríbeme por WhatsApp abajo.' },
    formOr: { pt: 'ou', en: 'or', es: 'o' },
    formWa: { pt: 'Falar pelo WhatsApp', en: 'Chat on WhatsApp', es: 'Hablar por WhatsApp' },
    formSubject: { pt: 'Novo projeto pelo portfólio', en: 'New project from your portfolio', es: 'Nuevo proyecto desde el portafolio' },
    formHello: { pt: 'Olá! Vim pelo seu portfólio.', en: 'Hi! I found you through your portfolio.', es: '¡Hola! Llegué por tu portafolio.' },
    formReply: { pt: 'Meu e-mail para resposta', en: 'My email for your reply', es: 'Mi correo para responder' },
  },
  services: {
    index: { pt: '(03) — Serviços', en: '(03) — Services', es: '(03) — Servicios' },
    title: { pt: 'O que posso criar para você', en: 'What I can create for you', es: 'Lo que puedo crear para ti' },
    kicker: { pt: 'Escolha um ponto de partida. A gente monta o escopo junto.', en: 'Pick a starting point. We shape the scope together.', es: 'Elige un punto de partida. Armamos el alcance contigo.' },
    want: { pt: 'Quero esse →', en: 'I want this →', es: 'Lo quiero →' },
  },
  process: {
    index: { pt: '(04) — Como funciona', en: '(04) — How it works', es: '(04) — Cómo funciona' },
    title: { pt: 'Simples, do início ao fim', en: 'Simple, start to finish', es: 'Simple, de principio a fin' },
    kicker: { pt: 'Você acompanha cada etapa e aprova antes de seguir.', en: 'You follow every step and approve before we move on.', es: 'Acompañas cada etapa y apruebas antes de seguir.' },
    gets: { pt: 'Você recebe', en: 'You get', es: 'Recibes' },
    step: { pt: 'Etapa', en: 'Step', es: 'Etapa' },
    chat1: { pt: 'Oi! Quero um site novo pra minha empresa.', en: 'Hi! I need a new website for my business.', es: '¡Hola! Quiero un sitio nuevo para mi empresa.' },
    chat2: { pt: 'Que ótimo! Me conta: quem é seu público?', en: 'Great! Tell me: who is your audience?', es: '¡Genial! Cuéntame: ¿quién es tu público?' },
    chat3: { pt: 'Pequenas empresas da região.', en: 'Small local businesses.', es: 'Pequeñas empresas de la región.' },
    doc: { pt: 'Proposta', en: 'Proposal', es: 'Propuesta' },
    scope: { pt: 'Escopo', en: 'Scope', es: 'Alcance' },
    time: { pt: 'Prazo', en: 'Timeline', es: 'Plazo' },
    price: { pt: 'Valor', en: 'Price', es: 'Precio' },
    approve: { pt: 'Aprovar', en: 'Approve', es: 'Aprobar' },
    you: { pt: 'Você', en: 'You', es: 'Tú' },
    comment: { pt: 'Amei essa versão!', en: 'Love this version!', es: '¡Me encanta esta versión!' },
    live: { pt: 'No ar', en: 'Live', es: 'En línea' },
    publishing: { pt: 'Publicando…', en: 'Publishing…', es: 'Publicando…' },
  },
  faq: {
    index: { pt: '(07) — Dúvidas', en: '(07) — FAQ', es: '(07) — Preguntas' },
    title: { pt: 'Perguntas frequentes', en: 'Frequently asked questions', es: 'Preguntas frecuentes' },
    more: { pt: 'Não achou sua dúvida? Fale comigo e respondo rapidinho.', en: "Didn't find your question? Talk to me and I'll reply quickly.", es: '¿No encontraste tu duda? Escríbeme y respondo enseguida.' },
  },
  testimonials: {
    index: { pt: '(06) — Clientes', en: '(06) — Clients', es: '(06) — Clientes' },
    title: { pt: 'Quem já trabalhou comigo', en: 'Who I have worked with', es: 'Con quién he trabajado' },
    kicker: { pt: 'O que dizem as empresas e pessoas que confiaram no meu trabalho.', en: 'What companies and people who trusted my work say.', es: 'Lo que dicen las empresas y personas que confiaron en mi trabajo.' },
    clients: { pt: 'Empresas atendidas', en: 'Clients', es: 'Empresas atendidas' },
  },
  band: {
    title: { pt: 'Tem uma ideia? Eu transformo em produto.', en: "Got an idea? I'll turn it into a product.", es: '¿Tienes una idea? La convierto en producto.' },
    start: { pt: 'Começar meu projeto', en: 'Start my project', es: 'Empezar mi proyecto' },
  },
} satisfies Record<string, Record<string, T>>
