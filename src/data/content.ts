// ✏️ Edite este arquivo para atualizar o conteúdo do portfólio.

export const profile = {
  name: 'Nat Stelluto',
  role: 'UI/UX Designer & Front-end Developer',
  tagline: 'Desenho interfaces que as pessoas entendem e construo o código que as faz funcionar.',
  location: 'Brasil',
  email: 'nataliastellutos@gmail.com',
  links: {
    github: 'https://github.com/nstelluto',
    figma: 'https://www.figma.com/@nstelluto',
    linkedin: 'https://www.linkedin.com/in/natalia-stelluto-22ba94169/',
  },
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/natalia-stelluto-22ba94169/' },
    { label: 'Behance', url: 'https://www.behance.net/nataliastelluto1' },
    { label: 'Dribbble', url: 'https://dribbble.com/nstelluto' },
    { label: 'Instagram', url: 'https://www.instagram.com/stelluto.design/' },
    { label: 'Figma', url: 'https://www.figma.com/@nstelluto' },
    { label: 'GitHub', url: 'https://github.com/nstelluto' },
  ],
  skills: ['UI Design', 'UX Research', 'Design Systems', 'Arquitetura de Informação', 'Wireframes', 'Prototipagem', 'Testes de Usabilidade', 'Acessibilidade', 'Figma', 'React', 'React Native', 'HTML5', 'CSS/SCSS', 'JavaScript', 'Git', 'IA no design'],
  about: {
    photo: 'nat.jpg',
    headline: 'Transformo requisitos complexos de negócio em experiências limpas, modernas e escaláveis.',
    paragraphs: [
      'Sou UI/UX Designer e Desenvolvedora Front-end com mais de 6 anos de experiência criando produtos digitais intuitivos, centrados no usuário e acessíveis.',
      'Atuo em todo o processo de design de produto: pesquisa com usuários, arquitetura de informação, wireframes, protótipos de alta fidelidade, testes de usabilidade e implementação no front-end.',
      'Sou pós-graduada em UI/UX Design (Google) e formada em Sistemas para Internet. Gosto de trabalhar com times multidisciplinares para criar experiências que unem as necessidades das pessoas aos objetivos do negócio.',
    ],
    stats: [
      ['6+', 'anos de experiência'],
      ['Pós Google', 'UI/UX Design'],
      ['Design + Code', 'do research ao front-end'],
    ],
    availability: 'Aberta a oportunidades remotas e internacionais em UI/UX, Product Design e Front-end.',
  },
}

export type DesignProject = {
  title: string
  category: string
  year?: string
  description: string
  url: string
  /** Imagem de capa: coloque o arquivo em /public/covers e use 'covers/arquivo.png' */
  cover?: string
  /** Cores do gradiente usado quando não há capa */
  palette: [string, string]
}

// Projetos de design (capas exportadas dos arquivos do Figma)
export const designProjects: DesignProject[] = [
  {
    title: 'LP New WhatsApp',
    category: 'Landing Page · UI Design',
    description: 'Redesign da landing page do WhatsApp com foco em segurança e simplicidade: hero com mockups, seções de grupos, mídia e criptografia, depoimentos e CTA de download.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/lp-whatsapp.jpg',
    palette: ['#0f1a14', '#1f7a3a'],
  },
  {
    title: 'AmFrota',
    category: 'App Mobile · UI/UX',
    description: 'Aplicativo mobile para gestão de abastecimento de frotas, com identidade visual, biblioteca de assets e interfaces mobile.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/amfrota.jpg',
    palette: ['#ffffff', '#ffd5d5'],
  },
  {
    title: 'eGames',
    category: 'Website · Landing Page',
    description: 'Website para a eGames, do wireframe à interface final, com versões desktop e mobile.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/egames.jpg',
    palette: ['#1a1033', '#3a1f6b'],
  },
  {
    title: 'B2BTradeCenter',
    category: 'Redesign · Web App',
    description: 'Redesign da plataforma B2BTradeCenter com as mudanças para FDA, comparando o layout antigo com a nova interface.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/b2btradecenter.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
  {
    title: 'B2Brazil Plans',
    category: 'Página de Planos · UI Design',
    description: 'Nova página de planos da B2Brazil, apresentando as opções de assinatura de forma clara e comparável.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/plans.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
  {
    title: 'B2BSafePay',
    category: 'Landing Page · UI Design',
    description: 'Landing page do B2BSafePay, solução de pagamento seguro para negociações entre empresas.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/b2bsafepay.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
  {
    title: 'B2Brazil Negotiation Center',
    category: 'Dashboard · Web App',
    description: 'Central de negociações e dashboard da B2Brazil, redesenhados para organizar propostas e acompanhar negócios.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/negotiation.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
  {
    title: 'B2Brazil New Menu Header',
    category: 'Navegação · UI Design',
    description: 'Novo header e menu de navegação da B2Brazil, reorganizando a arquitetura de informação para acesso mais rápido às áreas da plataforma.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/new-header.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
  {
    title: 'B2Brazil Premium & Premium Plus',
    category: 'Planos · UI Design',
    description: 'Páginas dos planos Premium e Premium Plus da B2Brazil, destacando os benefícios de cada assinatura para empresas que querem vender no exterior.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/premium.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
  {
    title: 'B2Brazil Notificações',
    category: 'E-mail Marketing · UX Writing',
    description: 'Série de e-mails transacionais e de onboarding da B2Brazil: boas-vindas, cadastro, leads de compra, fornecedores qualificados e dicas para fechar mais negócios.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/notification.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
  {
    title: 'B2Brazil Modal de Pagamento',
    category: 'Checkout · UI Design',
    description: 'Modal de upgrade e pagamento do plano Premium, com resumo de benefícios, cupom de desconto e escolha entre PagSeguro, Mercado Pago e PayPal.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/payment-modal.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
  {
    title: 'B2Brazil Institucional',
    category: 'Páginas Institucionais · Web',
    description: 'Conjunto de páginas institucionais da B2Brazil, apresentando a empresa, seus serviços e a proposta de valor para o comércio exterior.',
    url: 'https://www.figma.com/@nstelluto',
    cover: 'covers/institucional.jpg',
    palette: ['#f5f5f5', '#e6e6e6'],
  },
]

export type CodeProject = {
  name: string
  description: string
  stack: string[]
  repo: string
  demo?: string
  year: string
}

const gh = (r: string) => `https://github.com/nstelluto/${r}`

// TODO: confirmar com a Nat quais repositórios entram
export const codeProjects: CodeProject[] = [
  { name: 'Ateliê Beads', description: 'Calculadora que converte fotos em moldes para hama e perler beads (2,6 mm e 5 mm), com contagem por cor, tamanho, preço de venda, modo montagem e galeria.', stack: ['React', 'TypeScript', 'Supabase', 'PWA'], repo: gh('atelie-beads'), year: '2026' },
  { name: 'Dashboard Heróis', description: 'Plataforma que lista heróis e vilões, com busca por nome e lista de favoritos.', stack: ['React', 'JavaScript', 'API'], repo: gh('dashboard-herois'), year: '2022' },
  { name: 'Bank Zed', description: 'Tela de criação de conta bancária com validação. Design da interface, logo e layout funcional feitos por mim.', stack: ['React', 'UI Design', 'Branding'], repo: gh('bank_zed'), year: '2021' },
  { name: 'Cuidados Contra Covid-19', description: 'App em React Native que lembra as pessoas de trocar a máscara.', stack: ['React Native', 'Mobile'], repo: gh('cuidadosContraCovid19'), year: '2020' },
  { name: 'Clientes & Produtos', description: 'App que lista, cadastra, edita e exclui produtos e clientes.', stack: ['Flutter', 'Dart', 'CRUD'], repo: gh('-Products_Customers'), year: '2020' },
  { name: 'Flutter SQLite', description: 'Cadastro, consulta e exclusão de clientes com banco local SQLite.', stack: ['Flutter', 'SQLite'], repo: gh('Flutter_sqlLite'), year: '2020' },
  { name: 'Conversor de Moedas', description: 'App de conversão de moedas com cotação em tempo real.', stack: ['Flutter', 'Dart', 'API'], repo: gh('Currency_Converter'), year: '2020' },
  { name: 'Calculadora de IMC', description: 'App para calcular o índice de massa corporal.', stack: ['Flutter', 'Dart'], repo: gh('App_IMC'), year: '2020' },
  { name: 'Consulta CEP', description: 'App para consultar endereços a partir do CEP.', stack: ['Flutter', 'API'], repo: gh('CEP-_Query'), year: '2020' },
  { name: 'Portal Klakete', description: 'Portal sobre cinema desenvolvido no projeto integrador da faculdade.', stack: ['PHP', 'MySQL', 'CSS'], repo: gh('portal-klakete'), year: '2019' },
  { name: 'Nosso Lar', description: 'E-commerce desenvolvido em PHP.', stack: ['PHP', 'CSS', 'E-commerce'], repo: gh('nossolar'), year: '2019' },
]
