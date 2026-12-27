// ✏️ Estudos de caso: o que aparece ao clicar num projeto de design.
// Cada chave é o `slug` do projeto em content.ts. Todos os campos são opcionais:
// o que estiver vazio simplesmente não aparece.
//
//   challenge: o problema ou objetivo do cliente
//   process:   como você chegou na solução (pesquisa, testes, decisões)
//   result:    o que mudou depois (números, feedback, lançamento)
//   deliverables: o que foi entregue
//   gallery:   imagens extras em /public/cases (ex.: 'cases/amfrota-1.jpg')
//   live:      link do projeto no ar
import type { T } from '../i18n'

export type CaseStudy = {
  challenge?: T
  process?: T
  result?: T
  deliverables?: T[]
  gallery?: string[]
  live?: string
}

const d = (pt: string, en: string, es: string): T => ({ pt, en, es })

export const cases: Record<string, CaseStudy> = {
  'toca-pixel': {
    live: 'https://nstelluto.github.io/toca-pixel/',
    deliverables: [
      d('Identidade com estética de videogame e pixel art', 'Video-game visual identity and pixel art', 'Identidad con estética de videojuego y pixel art'),
      d('Corações e conquistas para quem explora a vitrine', 'Hearts and achievements for exploring the gallery', 'Corazones y logros para quien explora la vitrina'),
      d('Vitrine de peças e pedidos de encomenda', 'Product gallery and custom orders', 'Vitrina de piezas y pedidos por encargo'),
      d('Código do zero e publicação no GitHub Pages', 'Built from scratch and deployed on GitHub Pages', 'Código desde cero y publicación en GitHub Pages'),
    ],
  },
  'lp-whatsapp': {
    deliverables: [
      d('Hero com mockups do app', 'Hero with app mockups', 'Hero con mockups de la app'),
      d('Seções de grupos, mídia e criptografia', 'Groups, media and encryption sections', 'Secciones de grupos, multimedia y cifrado'),
      d('Depoimentos e CTA de download', 'Testimonials and download CTA', 'Testimonios y CTA de descarga'),
    ],
  },
  amfrota: {
    deliverables: [
      d('Identidade visual do app', 'App visual identity', 'Identidad visual de la app'),
      d('Biblioteca de assets', 'Asset library', 'Biblioteca de assets'),
      d('Interfaces mobile de abastecimento e gestão', 'Mobile fueling and management screens', 'Interfaces móviles de abastecimiento y gestión'),
    ],
  },
  egames: {
    deliverables: [
      d('Wireframes', 'Wireframes', 'Wireframes'),
      d('Interface final desktop', 'Final desktop interface', 'Interfaz final desktop'),
      d('Versão mobile', 'Mobile version', 'Versión móvil'),
    ],
  },
  b2btradecenter: {
    gallery: ['cases/b2btradecenter-home.jpg'],
  },
  'b2brazil-plans': {
    deliverables: [
      d('Página de planos com comparação clara', 'Pricing page with a clear comparison', 'Página de planes con comparación clara'),
    ],
  },
  b2bsafepay: {
    deliverables: [
      d('Landing page do produto', 'Product landing page', 'Landing page del producto'),
      d('Explicação do fluxo de transação segura', 'Secure transaction flow explained', 'Explicación del flujo de transacción segura'),
    ],
  },
  'b2brazil-negotiation': {
    challenge: d(
      'Reunir em um só lugar as negociações com empresas de vários países, cada uma com seu prazo e seu status, sem que o usuário perca de vista o que precisa de resposta.',
      'Bring negotiations with companies from many countries into one place, each with its own deadline and status, without users losing track of what needs a reply.',
      'Reunir en un solo lugar las negociaciones con empresas de varios países, cada una con su plazo y su estado, sin que el usuario pierda de vista lo que necesita respuesta.',
    ),
    process: d(
      'Mantive a lista de negociações sempre visível, ao lado da área de trabalho. Cada linha mostra quem é o contato, o país, o selo de verificação e as mensagens pendentes. Os prazos ganharam cor e contagem regressiva, para o mais urgente saltar aos olhos. Busca, filtros e paginação ajudam quem tem muitas negociações abertas. O cadastro foi dividido em cinco etapas curtas, com uma ação principal por vez.',
      'I kept the negotiation list always visible, next to the work area. Each row shows the contact, country, verification badge and pending messages. Deadlines got colors and a countdown, so the most urgent one stands out. Search, filters and pagination help people with many open negotiations. Profile setup was split into five short steps, with one main action at a time.',
      'Mantuve la lista de negociaciones siempre visible, junto al área de trabajo. Cada fila muestra el contacto, el país, la insignia de verificación y los mensajes pendientes. Los plazos tienen color y cuenta regresiva, para que lo más urgente salte a la vista. Búsqueda, filtros y paginación ayudan a quien tiene muchas negociaciones abiertas. El registro se dividió en cinco pasos cortos, con una acción principal a la vez.',
    ),
    deliverables: [
      d('Central de negociações', 'Negotiation center', 'Central de negociaciones'),
      d('Dashboard para acompanhar propostas', 'Dashboard to track proposals', 'Dashboard para seguir propuestas'),
      d('Cadastro em cinco etapas', 'Five-step profile setup', 'Registro en cinco pasos'),
    ],
  },
  'b2brazil-header': {
    deliverables: [
      d('Nova arquitetura de informação do menu', 'New menu information architecture', 'Nueva arquitectura de información del menú'),
      d('Header e menu de navegação', 'Header and navigation menu', 'Header y menú de navegación'),
    ],
  },
  'b2brazil-premium': {
    deliverables: [
      d('Página do plano Premium', 'Premium plan page', 'Página del plan Premium'),
      d('Página do plano Premium Plus', 'Premium Plus plan page', 'Página del plan Premium Plus'),
    ],
  },
  'b2brazil-notificacoes': {
    deliverables: [
      d('E-mails de boas-vindas e cadastro', 'Welcome and sign-up emails', 'Emails de bienvenida y registro'),
      d('E-mails de leads e fornecedores qualificados', 'Leads and qualified supplier emails', 'Emails de leads y proveedores calificados'),
      d('Textos (UX writing) da série', 'UX writing for the series', 'Textos (UX writing) de la serie'),
    ],
  },
  'b2brazil-pagamento': {
    deliverables: [
      d('Modal de upgrade com resumo de benefícios', 'Upgrade modal with benefits summary', 'Modal de upgrade con resumen de beneficios'),
      d('Cupom de desconto', 'Discount coupon', 'Cupón de descuento'),
      d('Escolha entre PagSeguro, Mercado Pago e PayPal', 'Choice of PagSeguro, Mercado Pago or PayPal', 'Elección entre PagSeguro, Mercado Pago y PayPal'),
    ],
  },
  'b2brazil-institucional': {
    deliverables: [
      d('Páginas institucionais da empresa e serviços', 'Company and services pages', 'Páginas institucionales de la empresa y servicios'),
    ],
  },
}
