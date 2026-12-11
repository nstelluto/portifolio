// Logo Stelluto Design (arquivos da Nat): símbolo "S" com ponto orquídea + "stelluto / DESIGN" em Sora.
export function LogoMark({ size = 30, ink = '#FFFFFF', dot = '#E84BFF' }: { size?: number; ink?: string; dot?: string }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M65.04 28.53 A16 16 0 1 0 50 50 A16 16 0 1 1 34.96 71.47" fill="none" stroke={ink} strokeWidth="11" strokeLinecap="round" />
      <circle cx="76" cy="17" r="6.5" fill={dot} />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wm-name">stelluto</span>
      <span className="wm-sub">DESIGN</span>
    </span>
  )
}
