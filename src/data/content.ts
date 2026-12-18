// ✏️ Edite este arquivo para atualizar o conteúdo do portfólio.
// Textos traduzidos usam { pt, en, es }.
import type { T, Text } from '../i18n'

export const profile = {
  name: 'Stelluto Design',
  cnpj: '43.042.972/0001-51',
  // Chave pública do Web3Forms (envio do formulário). Vazia = usa o FormSubmit.
  web3formsKey: '',
  // Código do GoatCounter para contar visitas e cliques (ex.: 'stelluto'). Vazio = desligado.
  goatcounter: '',
  role: 'UI/UX Designer & Front-end Developer',
  email: 'nataliastellutos@gmail.com',
  links: {
    github: 'https://github.com/nstelluto',
    figma: 'https://www.figma.com/@nstelluto',
    linkedin: 'https://www.linkedin.com/in/natalia-stelluto/',
    whatsapp: 'https://wa.me/5515996866924',
  },
  socials: [
    { label: 'WhatsApp', url: 'https://wa.me/5515996866924' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/natalia-stelluto/' },
    { label: 'Behance', url: 'https://www.behance.net/nataliastelluto1' },
    { label: 'Dribbble', url: 'https://dribbble.com/nstelluto' },
    { label: 'Instagram', url: 'https://www.instagram.com/stelluto.design/' },
    { label: 'Figma', url: 'https://www.figma.com/@nstelluto' },
    { label: 'GitHub', url: 'https://github.com/nstelluto' },
  ],
  skills: [
    'UI Design', 'UX Research', 'Design Systems',
    { pt: 'Arquitetura de Informação', en: 'Information Architecture', es: 'Arquitectura de Información' },
    'Wireframes',
    { pt: 'Prototipagem', en: 'Prototyping', es: 'Prototipado' },
    { pt: 'Testes de Usabilidade', en: 'Usability Testing', es: 'Pruebas de Usabilidad' },
    { pt: 'Acessibilidade', en: 'Accessibility', es: 'Accesibilidad' },
    'Figma', 'React', 'React Native', 'HTML5', 'CSS/SCSS', 'JavaScript', 'Git',
    { pt: 'IA no design', en: 'AI-powered design', es: 'IA en el diseño' },
  ] as Text[],
  about: {
    photo: 'nat-3.jpg',
    headline: {
      pt: 'Transformo requisitos complexos de negócio em experiências limpas, modernas e escaláveis.',
      en: 'I turn complex business requirements into clean, modern and scalable experiences.',
      es: 'Transformo requisitos de negocio complejos en experiencias limpias, modernas y escalables.',
    } as T,
    paragraphs: [
      {
        pt: 'Sou UI/UX Designer e Desenvolvedora Front-end brasileira, atuando desde 2019 na criação de produtos digitais intuitivos, centrados no usuário e acessíveis.',
        en: "I'm a Brazilian UI/UX Designer and Front-end Developer who has been designing intuitive, user-centered and accessible digital products since 2019.",
        es: 'Soy Diseñadora UI/UX y Desarrolladora Front-end brasileña, creando desde 2019 productos digitales intuitivos, centrados en el usuario y accesibles.',
      },
      {
        pt: 'Atuo em todo o processo de design de produto: pesquisa com usuários, arquitetura de informação, wireframes, protótipos de alta fidelidade, testes de usabilidade e implementação no front-end.',
        en: 'I work across the entire product design process, from user research and information architecture to wireframing, high-fidelity prototyping, usability testing and front-end implementation.',
        es: 'Trabajo en todo el proceso de diseño de producto: investigación con usuarios, arquitectura de información, wireframes, prototipos de alta fidelidad, pruebas de usabilidad e implementación front-end.',
      },
      {
        pt: 'Tenho formação em UI/UX Design pelo Google e sou tecnóloga em Sistemas para Internet. Gosto de trabalhar com times multidisciplinares para criar experiências que unem as necessidades das pessoas aos objetivos do negócio.',
        en: 'I trained in UI/UX Design with Google and hold a technology degree in Internet Systems. I enjoy collaborating with cross-functional teams to create impactful digital experiences that combine user needs with business goals.',
        es: 'Tengo formación en Diseño UI/UX por Google y soy tecnóloga en Sistemas para Internet. Disfruto colaborar con equipos multidisciplinarios para crear experiencias que unen las necesidades de las personas con los objetivos del negocio.',
      },
    ] as T[],
    // Números em destaque: valor, sufixo e legenda
    stats: [
      { value: 7, suffix: '', label: { pt: 'anos de experiência', en: 'years of experience', es: 'años de experiencia' } },
      { value: 1, suffix: 'K', label: { pt: 'telas criadas', en: 'screens designed', es: 'pantallas creadas' } },
      { value: 20, suffix: '', label: { pt: 'clientes atendidos', en: 'clients served', es: 'clientes atendidos' } },
    ] as { value: number; suffix: string; label: Text }[],
    availability: {
      pt: 'Baseada no Brasil · aberta a projetos e conversas.',
      en: 'Based in Brazil · open to projects and conversations.',
      es: 'Desde Brasil · abierta a proyectos y conversaciones.',
    } as T,
  },
}

export type DesignProject = {
  /** Identificador usado no link do estudo de caso (#/projeto/slug) */
  slug: string
  /** true = não aparece no site (ex.: capa ainda com texto de exemplo) */
  hidden?: boolean
  title: Text
  category: Text
  description: T
  url: string
  /** Imagem de capa em /public/covers */
  cover?: string
  /** Vídeo curto do site rodando (mostrado dentro de uma janela de navegador) */
  video?: string
  poster?: string
  /** Cores do gradiente usado quando não há capa */
  palette: [string, string]
}

const P = 'https://www.figma.com/@nstelluto'
const G: [string, string] = ['#f5f5f5', '#e6e6e6']

export const designProjects: DesignProject[] = [
  {
    slug: 'toca-pixel', title: 'Toca Pixel', category: { pt: 'Site · Design + Código', en: 'Website · Design + Code', es: 'Sitio · Diseño + Código' },
    url: 'https://nstelluto.github.io/toca-pixel/', video: 'media/toca-pixel.mp4', poster: 'media/toca-pixel-poster.jpg', palette: ['#2a0f52', '#5B1FA0'],
    description: {
      pt: 'Vitrine online de artesanato em hama beads com clima de videogame: pixel art, corações, conquistas, jogo de montar peças, vitrine e pedidos de encomenda. Design e código do zero.',
      en: 'Online showcase for handmade hama bead art with a video-game feel: pixel art, hearts, achievements, a build-your-own game, a product gallery and custom orders. Designed and built from scratch.',
      es: 'Vitrina online de artesanía en hama beads con estilo de videojuego: pixel art, corazones, logros, juego para crear piezas, vitrina y pedidos por encargo. Diseño y código desde cero.',
    },
  },
  {
    slug: 'lp-whatsapp', title: 'LP New WhatsApp', category: 'Landing Page · UI Design', url: P, cover: 'covers/lp-whatsapp.jpg', palette: ['#0f1a14', '#1f7a3a'],
    description: {
      pt: 'Redesign da landing page do WhatsApp com foco em segurança e simplicidade: hero com mockups, seções de grupos, mídia e criptografia, depoimentos e CTA de download.',
      en: 'WhatsApp landing page redesign focused on security and simplicity: mockup hero, groups, media and encryption sections, testimonials and a download CTA.',
      es: 'Rediseño de la landing page de WhatsApp enfocado en seguridad y simplicidad: hero con mockups, secciones de grupos, multimedia y cifrado, testimonios y CTA de descarga.',
    },
  },
  {
    slug: 'amfrota', title: 'AmFrota', category: { pt: 'App Mobile · UI/UX', en: 'Mobile App · UI/UX', es: 'App Móvil · UI/UX' }, url: P, cover: 'covers/amfrota.jpg', palette: ['#ffffff', '#ffd5d5'],
    description: {
      pt: 'Aplicativo mobile para gestão de abastecimento de frotas, com identidade visual, biblioteca de assets e interfaces mobile.',
      en: 'Mobile app for fleet fueling management, including visual identity, asset library and mobile interfaces.',
      es: 'App móvil para la gestión de abastecimiento de flotas, con identidad visual, biblioteca de assets e interfaces móviles.',
    },
  },
  {
    slug: 'egames', title: 'eGames', category: 'Website · Landing Page', url: P, cover: 'covers/egames.jpg', palette: ['#1a1033', '#3a1f6b'],
    description: {
      pt: 'Website para a eGames, do wireframe à interface final, com versões desktop e mobile.',
      en: 'Website for eGames, from wireframe to final interface, with desktop and mobile versions.',
      es: 'Sitio web para eGames, del wireframe a la interfaz final, con versiones desktop y móvil.',
    },
  },
  {
    slug: 'b2btradecenter', title: 'B2BTradeCenter', category: 'Redesign · Web App', url: P, cover: 'covers/b2btradecenter.jpg', palette: G,
    description: {
      pt: 'Redesign da plataforma B2BTradeCenter com as mudanças para FDA, comparando o layout antigo com a nova interface.',
      en: 'Redesign of the B2BTradeCenter platform for the FDA changes, comparing the old layout with the new interface.',
      es: 'Rediseño de la plataforma B2BTradeCenter con los cambios para la FDA, comparando el layout anterior con la nueva interfaz.',
    },
  },
  {
    slug: 'b2brazil-plans', title: 'B2Brazil Plans', category: { pt: 'Página de Planos · UI Design', en: 'Pricing Page · UI Design', es: 'Página de Planes · UI Design' }, url: P, cover: 'covers/plans.jpg', palette: G,
    description: {
      pt: 'Nova página de planos da B2Brazil, apresentando as opções de assinatura de forma clara e comparável.',
      en: "New pricing page for B2Brazil, presenting subscription options in a clear, comparable way.",
      es: 'Nueva página de planes de B2Brazil, presentando las opciones de suscripción de forma clara y comparable.',
    },
  },
  {
    slug: 'b2bsafepay', title: 'B2BSafePay', category: 'Landing Page · UI Design', url: P, cover: 'covers/b2bsafepay.jpg', palette: G,
    description: {
      pt: 'Landing page do B2BSafePay, solução de pagamento seguro para negociações entre empresas.',
      en: 'Landing page for B2BSafePay, a secure payment solution for business-to-business deals.',
      es: 'Landing page de B2BSafePay, solución de pago seguro para negociaciones entre empresas.',
    },
  },
  {
    slug: 'b2brazil-negotiation', title: 'B2Brazil Negotiation Center', category: 'Dashboard · Web App', url: P, cover: 'covers/negotiation.jpg', palette: G,
    description: {
      pt: 'Central de negociações e dashboard da B2Brazil, redesenhados para organizar propostas e acompanhar negócios.',
      en: "B2Brazil's negotiation center and dashboard, redesigned to organize proposals and track deals.",
      es: 'Central de negociaciones y dashboard de B2Brazil, rediseñados para organizar propuestas y seguir negocios.',
    },
  },
  {
    slug: 'b2brazil-header', title: 'B2Brazil New Menu Header', category: { pt: 'Navegação · UI Design', en: 'Navigation · UI Design', es: 'Navegación · UI Design' }, url: P, cover: 'covers/new-header.jpg', palette: G,
    description: {
      pt: 'Novo header e menu de navegação da B2Brazil, reorganizando a arquitetura de informação para acesso mais rápido às áreas da plataforma.',
      en: "New header and navigation menu for B2Brazil, restructuring the information architecture for faster access to the platform's areas.",
      es: 'Nuevo header y menú de navegación de B2Brazil, reorganizando la arquitectura de información para un acceso más rápido a las áreas de la plataforma.',
    },
  },
  {
    slug: 'b2brazil-premium', title: 'B2Brazil Premium & Premium Plus', category: { pt: 'Planos · UI Design', en: 'Plans · UI Design', es: 'Planes · UI Design' }, url: P, cover: 'covers/premium.jpg', palette: G,
    description: {
      pt: 'Páginas dos planos Premium e Premium Plus da B2Brazil, destacando os benefícios de cada assinatura para empresas que querem vender no exterior.',
      en: "B2Brazil's Premium and Premium Plus plan pages, highlighting each subscription's benefits for companies that want to sell abroad.",
      es: 'Páginas de los planes Premium y Premium Plus de B2Brazil, destacando los beneficios de cada suscripción para empresas que quieren vender en el exterior.',
    },
  },
  {
    slug: 'b2brazil-notificacoes', title: { pt: 'B2Brazil Notificações', en: 'B2Brazil Notifications', es: 'B2Brazil Notificaciones' }, category: { pt: 'E-mail Marketing · UX Writing', en: 'Email Marketing · UX Writing', es: 'Email Marketing · UX Writing' }, url: P, cover: 'covers/notification.jpg', palette: G,
    description: {
      pt: 'Série de e-mails transacionais e de onboarding da B2Brazil: boas-vindas, cadastro, leads de compra, fornecedores qualificados e dicas para fechar mais negócios.',
      en: "B2Brazil's transactional and onboarding email series: welcome, sign-up, buying leads, qualified suppliers and tips to close more deals.",
      es: 'Serie de emails transaccionales y de onboarding de B2Brazil: bienvenida, registro, leads de compra, proveedores calificados y consejos para cerrar más negocios.',
    },
  },
  {
    slug: 'b2brazil-pagamento', hidden: true, title: { pt: 'B2Brazil Modal de Pagamento', en: 'B2Brazil Payment Modal', es: 'B2Brazil Modal de Pago' }, category: 'Checkout · UI Design', url: P, cover: 'covers/payment-modal.jpg', palette: G,
    description: {
      pt: 'Modal de upgrade e pagamento do plano Premium, com resumo de benefícios, cupom de desconto e escolha entre PagSeguro, Mercado Pago e PayPal.',
      en: 'Upgrade and payment modal for the Premium plan, with a benefits summary, discount coupon and a choice of PagSeguro, Mercado Pago or PayPal.',
      es: 'Modal de upgrade y pago del plan Premium, con resumen de beneficios, cupón de descuento y elección entre PagSeguro, Mercado Pago y PayPal.',
    },
  },
  {
    slug: 'b2brazil-institucional', title: { pt: 'B2Brazil Institucional', en: 'B2Brazil Corporate Pages', es: 'B2Brazil Institucional' }, category: { pt: 'Páginas Institucionais · Web', en: 'Corporate Pages · Web', es: 'Páginas Institucionales · Web' }, url: P, cover: 'covers/institucional.jpg', palette: G,
    description: {
      pt: 'Conjunto de páginas institucionais da B2Brazil, apresentando a empresa, seus serviços e a proposta de valor para o comércio exterior.',
      en: "Set of B2Brazil corporate pages presenting the company, its services and its value proposition for foreign trade.",
      es: 'Conjunto de páginas institucionales de B2Brazil, presentando la empresa, sus servicios y su propuesta de valor para el comercio exterior.',
    },
  },
]

export type CodeProject = {
  name: Text
  description: T
  stack: string[]
  repo: string
  /** Link do projeto no ar (mostra o botão "Ao vivo") */
  demo?: string
  /** true = aparece na lista principal; os outros ficam em "Ver mais" */
  featured?: boolean
  year: string
}

const gh = (r: string) => `https://github.com/nstelluto/${r}`

export const codeProjects: CodeProject[] = [
  { featured: true, name: 'Toca Pixel', year: '2026', stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'], repo: gh('toca-pixel'), demo: 'https://nstelluto.github.io/toca-pixel/', description: {
    pt: 'Site da Toca Pixel, loja de artesanato em hama beads, com estética de videogame, conquistas, jogo de pixel art e vitrine de peças.',
    en: 'Website for Toca Pixel, a hama bead craft shop, with a video-game look, achievements, a pixel art game and a product gallery.',
    es: 'Sitio de Toca Pixel, tienda de artesanía en hama beads, con estética de videojuego, logros, juego de pixel art y vitrina de piezas.' } },
  { featured: true, name: 'Ateliê Beads', year: '2026', stack: ['React', 'TypeScript', 'Vite', 'ONNX Runtime Web'], repo: gh('atelie-beads'), demo: 'https://nstelluto.github.io/atelie-beads/', description: {
    pt: 'Calculadora que converte fotos em moldes para hama e perler beads (2,6 mm e 5 mm), com contagem por cor, tamanho, preço de venda, modo montagem e galeria.',
    en: 'Tool that turns photos into hama and perler bead patterns (2.6 mm and 5 mm), with per-color counts, size, sale price, assembly mode and gallery.',
    es: 'Calculadora que convierte fotos en patrones para hama y perler beads (2,6 mm y 5 mm), con conteo por color, tamaño, precio de venta, modo montaje y galería.' } },
  { featured: true, name: { pt: 'Dashboard Heróis', en: 'Heroes Dashboard', es: 'Dashboard Héroes' }, year: '2022', stack: ['React', 'JavaScript', 'API'], repo: gh('dashboard-herois'), description: {
    pt: 'Plataforma que lista heróis e vilões, com busca por nome e lista de favoritos.',
    en: 'Platform listing heroes and villains, with search by name and a favorites list.',
    es: 'Plataforma que lista héroes y villanos, con búsqueda por nombre y lista de favoritos.' } },
  { featured: true, name: 'Bank Zed', year: '2021', stack: ['React', 'UI Design', 'Branding'], repo: gh('bank_zed'), description: {
    pt: 'Tela de criação de conta bancária com validação. Design da interface, logo e layout funcional feitos por mim.',
    en: 'Bank account sign-up screen with validation. Interface design, logo and working layout all by me.',
    es: 'Pantalla de creación de cuenta bancaria con validación. Diseño de interfaz, logo y layout funcional hechos por mí.' } },
  { featured: true, name: { pt: 'Cuidados Contra Covid-19', en: 'Covid-19 Care', es: 'Cuidados Contra Covid-19' }, year: '2020', stack: ['React Native', 'Mobile'], repo: gh('cuidadosContraCovid19'), description: {
    pt: 'App em React Native que lembra as pessoas de trocar a máscara.',
    en: 'React Native app that reminds people to change their mask.',
    es: 'App en React Native que recuerda a las personas cambiar su mascarilla.' } },
  { name: { pt: 'Clientes & Produtos', en: 'Customers & Products', es: 'Clientes y Productos' }, year: '2020', stack: ['Flutter', 'Dart', 'CRUD'], repo: gh('-Products_Customers'), description: {
    pt: 'App que lista, cadastra, edita e exclui produtos e clientes.',
    en: 'App to list, create, edit and delete products and customers.',
    es: 'App que lista, registra, edita y elimina productos y clientes.' } },
  { name: 'Flutter SQLite', year: '2020', stack: ['Flutter', 'SQLite'], repo: gh('Flutter_sqlLite'), description: {
    pt: 'Cadastro, consulta e exclusão de clientes com banco local SQLite.',
    en: 'Customer registration, lookup and deletion with a local SQLite database.',
    es: 'Registro, consulta y eliminación de clientes con base de datos local SQLite.' } },
  { name: { pt: 'Conversor de Moedas', en: 'Currency Converter', es: 'Conversor de Monedas' }, year: '2020', stack: ['Flutter', 'Dart', 'API'], repo: gh('Currency_Converter'), description: {
    pt: 'App de conversão de moedas com cotação em tempo real.',
    en: 'Currency conversion app with real-time rates.',
    es: 'App de conversión de monedas con cotización en tiempo real.' } },
  { name: { pt: 'Calculadora de IMC', en: 'BMI Calculator', es: 'Calculadora de IMC' }, year: '2020', stack: ['Flutter', 'Dart'], repo: gh('App_IMC'), description: {
    pt: 'App para calcular o índice de massa corporal.',
    en: 'App to calculate body mass index.',
    es: 'App para calcular el índice de masa corporal.' } },
  { name: { pt: 'Consulta CEP', en: 'Brazilian ZIP Lookup', es: 'Consulta de CEP' }, year: '2020', stack: ['Flutter', 'API'], repo: gh('CEP-_Query'), description: {
    pt: 'App para consultar endereços a partir do CEP.',
    en: 'App to look up Brazilian addresses by ZIP code (CEP).',
    es: 'App para consultar direcciones brasileñas a partir del CEP.' } },
  { name: 'Portal Klakete', year: '2019', stack: ['PHP', 'MySQL', 'CSS'], repo: gh('portal-klakete'), description: {
    pt: 'Portal sobre cinema desenvolvido no projeto integrador da faculdade.',
    en: 'Film portal built for a college capstone project.',
    es: 'Portal sobre cine desarrollado en el proyecto integrador de la facultad.' } },
  { name: 'Nosso Lar', year: '2019', stack: ['PHP', 'CSS', 'E-commerce'], repo: gh('nossolar'), description: {
    pt: 'E-commerce desenvolvido em PHP.',
    en: 'E-commerce built in PHP.',
    es: 'E-commerce desarrollado en PHP.' } },
]


// ✏️ Serviços oferecidos
export const services: { icon: string; title: Text; desc: Text; items: Text[] }[] = [
  {
    icon: '◐',
    title: { pt: 'Sites e landing pages', en: 'Websites & landing pages', es: 'Sitios y landing pages' },
    desc: { pt: 'Páginas rápidas e bonitas, pensadas para transformar visitantes em clientes.', en: 'Fast, beautiful pages built to turn visitors into customers.', es: 'Páginas rápidas y bonitas, pensadas para convertir visitantes en clientes.' },
    items: [
      { pt: 'Layout responsivo', en: 'Responsive layout', es: 'Diseño responsivo' },
      { pt: 'Textos e chamadas que vendem', en: 'Copy and calls to action that sell', es: 'Textos y llamadas que venden' },
      { pt: 'Site publicado e pronto para o Google', en: 'Live site, ready for Google', es: 'Sitio publicado y listo para Google' },
    ],
  },
  {
    icon: '▣',
    title: { pt: 'Apps e produtos digitais', en: 'Apps & digital products', es: 'Apps y productos digitales' },
    desc: { pt: 'UI/UX completo para apps, plataformas e dashboards que as pessoas sabem usar.', en: 'End-to-end UI/UX for apps, platforms and dashboards people know how to use.', es: 'UI/UX completo para apps, plataformas y dashboards que las personas saben usar.' },
    items: [
      { pt: 'Pesquisa e fluxos', en: 'Research and user flows', es: 'Investigación y flujos' },
      { pt: 'Wireframes e protótipo navegável', en: 'Wireframes and clickable prototype', es: 'Wireframes y prototipo navegable' },
      { pt: 'Testes de usabilidade', en: 'Usability testing', es: 'Pruebas de usabilidad' },
    ],
  },
  {
    icon: '◇',
    title: { pt: 'Design systems', en: 'Design systems', es: 'Design systems' },
    desc: { pt: 'Uma biblioteca organizada no Figma para seu time criar mais rápido e com consistência.', en: 'An organized Figma library so your team ships faster and more consistently.', es: 'Una biblioteca organizada en Figma para que tu equipo cree más rápido y con consistencia.' },
    items: [
      { pt: 'Componentes e variações', en: 'Components and variants', es: 'Componentes y variantes' },
      { pt: 'Cores, tipografia e tokens', en: 'Colors, typography and tokens', es: 'Colores, tipografía y tokens' },
      { pt: 'Documentação para o time', en: 'Documentation for your team', es: 'Documentación para el equipo' },
    ],
  },
  {
    icon: '</>',
    title: { pt: 'Desenvolvimento front-end', en: 'Front-end development', es: 'Desarrollo front-end' },
    desc: { pt: 'Transformo o design em código limpo, acessível e fácil de manter.', en: 'I turn the design into clean, accessible, maintainable code.', es: 'Convierto el diseño en código limpio, accesible y fácil de mantener.' },
    items: [
      { pt: 'React, Svelte e TypeScript', en: 'React, Svelte and TypeScript', es: 'React, Svelte y TypeScript' },
      { pt: 'Animações e interações', en: 'Animations and interactions', es: 'Animaciones e interacciones' },
      { pt: 'Publicação e manutenção', en: 'Deployment and maintenance', es: 'Publicación y mantenimiento' },
    ],
  },
]

// ✏️ Etapas do processo
export const processSteps: { title: Text; desc: Text; gets: Text }[] = [
  { title: { pt: 'Conversa', en: 'Discovery call', es: 'Conversación' }, desc: { pt: 'Entendo seu negócio, seu público e o que você quer alcançar.', en: 'I learn about your business, your audience and your goals.', es: 'Entiendo tu negocio, tu público y lo que quieres lograr.' }, gets: { pt: 'Objetivos e público mapeados', en: 'Goals and audience mapped', es: 'Objetivos y público mapeados' } },
  { title: { pt: 'Proposta', en: 'Proposal', es: 'Propuesta' }, desc: { pt: 'Você recebe escopo, prazo e valor claros, sem surpresas.', en: 'You get a clear scope, timeline and price. No surprises.', es: 'Recibes alcance, plazo y precio claros, sin sorpresas.' }, gets: { pt: 'Escopo, prazo e valor por escrito', en: 'Scope, timeline and price in writing', es: 'Alcance, plazo y precio por escrito' } },
  { title: { pt: 'Design', en: 'Design', es: 'Diseño' }, desc: { pt: 'Crio as telas e o protótipo. Você testa, comenta e aprova.', en: 'I design the screens and prototype. You test, comment and approve.', es: 'Creo las pantallas y el prototipo. Pruebas, comentas y apruebas.' }, gets: { pt: 'Protótipo navegável no Figma', en: 'Clickable prototype in Figma', es: 'Prototipo navegable en Figma' } },
  { title: { pt: 'Entrega', en: 'Launch', es: 'Entrega' }, desc: { pt: 'Entrego os arquivos ou o site no ar, com suporte depois do lançamento.', en: 'I hand over the files or the live site, with support after launch.', es: 'Entregamos los archivos o el sitio en línea, con soporte después del lanzamiento.' }, gets: { pt: 'Arquivos finais ou site no ar', en: 'Final files or live website', es: 'Archivos finales o sitio en línea' } },
]

// ✏️ Perguntas frequentes
export const faqs: { q: Text; a: Text }[] = [
  { q: { pt: 'Quanto custa um projeto?', en: 'How much does a project cost?', es: '¿Cuánto cuesta un proyecto?' }, a: { pt: 'Cada projeto tem um orçamento sob medida, de acordo com o escopo. Conte o que você precisa no formulário e eu envio uma proposta sem compromisso.', en: 'Every project gets a tailored quote based on scope. Tell me what you need in the form and I will send a no-obligation proposal.', es: 'Cada proyecto tiene un presupuesto a medida según el alcance. Cuéntame qué necesitas en el formulario y te envío una propuesta sin compromiso.' } },
  { q: { pt: 'Quanto tempo leva?', en: 'How long does it take?', es: '¿Cuánto tiempo lleva?' }, a: { pt: 'Uma landing page costuma levar de 1 a 3 semanas. Apps e design systems variam com o tamanho do projeto. O prazo exato vai na proposta.', en: 'A landing page usually takes 1 to 3 weeks. Apps and design systems depend on size. The exact timeline is in the proposal.', es: 'Una landing page suele llevar de 1 a 3 semanas. Apps y design systems varían según el tamaño. El plazo exacto va en la propuesta.' } },
  { q: { pt: 'Você atende fora do Brasil?', en: 'Do you work with clients outside Brazil?', es: '¿Atiendes fuera de Brasil?' }, a: { pt: 'Sim. Trabalho de forma remota, em português, inglês ou espanhol, no horário de Brasília (UTC−3).', en: 'Yes. I work remotely in Portuguese, English or Spanish, on Brasília time (UTC−3).', es: 'Sí. Trabajo de forma remota, en portugués, inglés o español, en horario de Brasilia (UTC−3).' } },
  { q: { pt: 'Você também desenvolve, ou só faz o design?', en: 'Do you also build it, or only design?', es: '¿También desarrollas o solo diseñas?' }, a: { pt: 'Os dois. Posso entregar só o design no Figma ou o site e o app prontos e publicados.', en: 'Both. I can deliver just the Figma design, or the finished site or app, live.', es: 'Las dos cosas. Puedo entregar solo el diseño en Figma o el sitio y la app listos y publicados.' } },
  { q: { pt: 'E depois que o projeto termina?', en: 'What happens after launch?', es: '¿Y después de terminar el proyecto?' }, a: { pt: 'Você recebe todos os arquivos e acessos. Se quiser, sigo com ajustes e manutenção.', en: 'You get all files and access. If you like, I can keep handling updates and maintenance.', es: 'Recibes todos los archivos y accesos. Si quieres, sigo con ajustes y mantenimiento.' } },
]


// ✏️ Depoimentos de clientes. A seção só aparece quando houver pelo menos um.
// Exemplo:
// { quote: { pt: '...', en: '...', es: '...' }, name: 'Nome Sobrenome', role: 'Cargo, Empresa' },
export const testimonials: { quote: Text; name: string; role: Text; photo?: string }[] = []

// ✏️ Empresas atendidas, mostradas em faixa acima dos depoimentos (só aparece se tiver itens).
// Pode ser só o nome ou um logo em /public/clients (ex.: { name: 'B2Brazil', logo: 'clients/b2brazil.svg' }).
export const clients: { name: string; logo?: string }[] = []

