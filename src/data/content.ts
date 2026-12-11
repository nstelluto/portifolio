// ✏️ Edite este arquivo para atualizar o conteúdo do portfólio.

export const profile = {
  name: 'Nat Stelluto',
  role: 'UI/UX Designer & Developer',
  tagline: 'Desenho interfaces que as pessoas entendem e construo o código que as faz funcionar.',
  location: 'Brasil',
  email: '', // ex.: 'voce@email.com'
  links: {
    github: 'https://github.com/nstelluto',
    figma: 'https://www.figma.com/@nstelluto',
    linkedin: '', // ex.: 'https://www.linkedin.com/in/...'
  },
  skills: ['UI Design', 'UX Research', 'Design Systems', 'Prototipagem', 'Figma', 'Webflow', 'React', 'React Native', 'Flutter', 'TypeScript', 'PHP', 'Motion Design'],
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

// TODO: substituir pelos projetos reais da Figma Community
export const designProjects: DesignProject[] = [
  {
    title: 'The Goonies',
    category: 'Web Design · Webflow',
    description: 'Site temático construído no Webflow, com narrativa em rolagem e direção de arte inspirada no filme.',
    url: 'https://the-goonies.webflow.io/',
    palette: ['#ff7a18', '#af002d'],
  },
  {
    title: 'Projeto Figma 01',
    category: 'UI Design · App',
    description: 'Placeholder: adicione aqui um projeto da sua página da Figma Community.',
    url: 'https://www.figma.com/@nstelluto',
    palette: ['#6a5cff', '#00d4ff'],
  },
  {
    title: 'Projeto Figma 02',
    category: 'Design System',
    description: 'Placeholder: adicione aqui um projeto da sua página da Figma Community.',
    url: 'https://www.figma.com/@nstelluto',
    palette: ['#d4ff3f', '#1fb96b'],
  },
  {
    title: 'Projeto Figma 03',
    category: 'Landing Page',
    description: 'Placeholder: adicione aqui um projeto da sua página da Figma Community.',
    url: 'https://www.figma.com/@nstelluto',
    palette: ['#ff5ca8', '#7b2ff7'],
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
