export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="currentColor" />
      <path d="M40.66 17 A10 10 0 1 0 32 32 A10 10 0 1 1 23.34 47" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="46" cy="47" r="3.6" fill="var(--accent)" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wm-name">stelluto</span>
      <span className="wm-sub">design</span>
    </span>
  )
}
