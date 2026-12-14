import { profile } from '../data/content'

// Contagem de visitas e cliques com o GoatCounter (grátis, sem cookies).
// Para ativar: crie uma conta em goatcounter.com e coloque o código em content.ts (profile.goatcounter).
declare global { interface Window { goatcounter?: { count: (o: { path: string; title?: string; event: boolean }) => void } } }

export function initAnalytics() {
  const code = profile.goatcounter
  if (!code || document.querySelector('script[data-goatcounter]')) return
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://gc.zgo.at/count.js'
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`
  document.head.appendChild(s)
  // Conta cliques em WhatsApp, CV, redes e projetos marcados com data-track
  document.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('a, button')
    if (!el) return
    const href = el.getAttribute('href') || ''
    const name = el.dataset.track
      || (href.includes('wa.me') ? 'whatsapp'
      : href.includes('/cv/') ? 'baixar-cv'
      : href.startsWith('mailto:') ? 'email'
      : null)
    if (name) track(name)
  })
}

export function track(event: string) {
  window.goatcounter?.count({ path: event, title: event, event: true })
}
