import type { ReactNode } from 'react'

/**
 * Antes deslocava o botão seguindo o mouse. Agora só envolve o botão:
 * o hover padrão (subir 2px + sombra) fica no CSS de .btn, igual ao "Enviar por e-mail".
 */
export default function Magnetic({ children }: { children: ReactNode; strength?: number }) {
  return <div style={{ display: 'inline-block' }}>{children}</div>
}
