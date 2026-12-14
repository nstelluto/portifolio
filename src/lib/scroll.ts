import type Lenis from 'lenis'

// Guarda a instância do scroll suave para pausar quando um menu ou modal está aberto.
let lenis: Lenis | null = null
export const setLenis = (l: Lenis | null) => { lenis = l }

/** Trava ou libera a rolagem da página (com ou sem o scroll suave). */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop(); else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
