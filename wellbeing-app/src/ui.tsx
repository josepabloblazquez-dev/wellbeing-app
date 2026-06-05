import { type ReactNode, type CSSProperties } from 'react'

/* Lucide-style line icons (1.75 stroke, rounded). Multi-path icons join
   their paths with '|'. */
export const ICONS: Record<string, string> = {
  menu: 'M4 6h16M4 12h16M4 18h16',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M20 6L9 17l-5-5',
  checkCircle: 'M22 11.08V12a10 10 0 1 1-5.93-9.14|M22 4L12 14.01l-3-3',
  lock: 'M5 11h14v10H5z|M8 11V7a4 4 0 0 1 8 0v4',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  shieldCheck: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z|M9 12l2 2 4-4',
  eyeOff: 'M9.88 9.88a3 3 0 1 0 4.24 4.24|M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68|M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.39-1.61|M2 2l20 20',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2|M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8|M23 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2|M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
  userPlus: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|M11 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8|M19 8v6M22 11h-6',
  clipboard: 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2|M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z|M8 12h8M8 16h5',
  bars: 'M12 20V10M18 20V4M6 20v-4',
  pie: 'M21.21 15.89A10 10 0 1 1 8 2.83|M22 12A10 10 0 0 0 12 2v10z',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6|M16 13H8M16 17H8M10 9H8',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|M7 10l5 5 5-5|M12 15V3',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  chevL: 'M15 18l-6-6 6-6',
  chevR: 'M9 18l6-6-6-6',
  chevD: 'M6 9l6 6 6-6',
  calendar: 'M8 2v4M16 2v4M3 10h18|M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z|M22 6l-10 7L2 6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z|M21 21l-4.35-4.35',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  building: 'M3 21h18|M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16|M9 7h2M9 11h2M9 15h2M13 7h2M13 11h2M13 15h2',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4|M16 17l5-5-5-5|M21 12H9',
  activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
  heart: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
  alert: 'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z|M12 9v4M12 17h.01',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z|M12 16v-4M12 8h.01',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z|M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3|M12 17h.01',
  sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z|M12 6v6l4 2',
  x: 'M18 6L6 18M6 6l12 12',
  edit: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7|M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z',
  trash: 'M3 6h18|M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2|M10 11v6M14 11v6',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
  layers: 'M12 2L2 7l10 5 10-5-10-5z|M2 17l10 5 10-5|M2 12l10 5 10-5',
  database: 'M12 8c4.97 0 9-1.34 9-3s-4.03-3-9-3-9 1.34-9 3 4.03 3 9 3z|M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5|M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3',
  list: 'M8 6h13M8 12h13M8 18h13|M3 6h.01M3 12h.01M3 18h.01',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  save: 'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z|M17 21v-8H7v8|M7 3v5h8',
  trending: 'M23 6l-9.5 9.5-5-5L1 18|M17 6h6v6',
  trendingDown: 'M23 18l-9.5-9.5-5 5L1 6|M17 18h6v-6',
  arrowsH: 'M8 3L4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4',
  refresh: 'M23 4v6h-6|M1 20v-6h6|M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15',
  dots: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  msg: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  play: 'M5 3l14 9-14 9V3z',
  bookOpen: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z|M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
  award: 'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z|M8.21 13.89L7 23l5-3 5 3-1.21-9.12',
}

export function Icon({ name, size = 18, style, className = '', strokeWidth }:
  { name: string; size?: number; style?: CSSProperties; className?: string; strokeWidth?: number }) {
  const d = ICONS[name]
  if (!d) return null
  const segs = d.split('|')
  return (
    <svg className={'lucide ' + className} viewBox="0 0 24 24" width={size} height={size}
      style={{ width: size, height: size, ...(style || {}) }} aria-hidden="true"
      strokeWidth={strokeWidth || undefined}>
      {segs.map((s, i) => <path key={i} d={s} />)}
    </svg>
  )
}

export function Brand({ size = 'md', inverse = false, onClick }:
  { size?: 'md' | 'lg'; inverse?: boolean; onClick?: () => void }) {
  return (
    <span className={'brand' + (size === 'lg' ? ' lg' : '') + (inverse ? ' inv' : '')}
      onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <span className="wm"><span className="t1">The Wellbeing</span><span className="t2">App</span></span>
    </span>
  )
}

type BtnVariant = 'primary' | 'ghost' | 'subtle' | 'orange' | 'quiet' | 'danger'
export function Button({ variant = 'primary', size, icon, iconRight, block, children, onClick, disabled, type, title }:
  { variant?: BtnVariant; size?: 'sm' | 'lg'; icon?: string; iconRight?: string; block?: boolean
    children?: ReactNode; onClick?: () => void; disabled?: boolean; type?: 'button' | 'submit'; title?: string }) {
  return (
    <button type={type || 'button'} title={title} disabled={disabled} onClick={onClick}
      className={['btn', variant, size || '', block ? 'block' : ''].join(' ').trim()}>
      {icon && <Icon name={icon} size={size === 'sm' ? 15 : 17} className="ic" />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 15 : 17} className="ic" />}
    </button>
  )
}

export function Badge({ kind, dot, children }: { kind?: string; dot?: boolean; children: ReactNode }) {
  return <span className={'badge ' + (kind || '')}>{dot && <span className="bdot" />}{children}</span>
}

export function Field({ label, optional, help, error, children, className }:
  { label?: string; optional?: boolean; help?: string; error?: string | null; children: ReactNode; className?: string }) {
  return (
    <div className={'field' + (className ? ' ' + className : '')}>
      {label && <label>{label}{optional && <span className="opt"> · optional</span>}</label>}
      {children}
      {error ? <div className="help err">{error}</div> : help ? <div className="help">{help}</div> : null}
    </div>
  )
}

export function Notice({ kind = 'info', icon, title, children }:
  { kind?: 'privacy' | 'info' | 'success' | 'warn'; icon?: string; title?: string; children: ReactNode }) {
  const def = ({ privacy: 'shieldCheck', info: 'info', success: 'checkCircle', warn: 'alert' } as Record<string, string>)[kind]
  return (
    <div className={'notice ' + kind}>
      <Icon name={icon || def} size={20} className="ic" />
      <div>{title && <strong>{title}</strong>}{children}</div>
    </div>
  )
}

export function Stat({ icon, label, value, unit, meta }:
  { icon?: string; label: string; value: ReactNode; unit?: string; meta?: ReactNode }) {
  return (
    <div className="stat">
      <div className="k">{icon && <Icon name={icon} size={15} />}{label}</div>
      <div className="v">{value}{unit && <small> {unit}</small>}</div>
      {meta && <div className="meta">{meta}</div>}
    </div>
  )
}

export function bandOf(score: number): 'good' | 'ok' | 'watch' | 'low' {
  if (score >= 7.5) return 'good'
  if (score >= 6) return 'ok'
  if (score >= 4.5) return 'watch'
  return 'low'
}
export const BAND_COLOR: Record<string, string> = { good: 'var(--band-good)', ok: 'var(--band-ok)', watch: 'var(--band-watch)', low: 'var(--band-low)' }
export const BAND_LABEL: Record<string, string> = { good: 'Strong', ok: 'Steady', watch: 'Needs attention', low: 'Priority' }

export function ScoreBar({ score, max = 10 }: { score: number; max?: number }) {
  const b = bandOf(score)
  return (
    <div className="scorebar">
      <div className="track"><span style={{ width: (score / max * 100) + '%', background: BAND_COLOR[b] }} /></div>
      <span className="num">{score.toFixed(1)}</span>
    </div>
  )
}

export function Progress({ value, total, kind, thin }:
  { value: number; total?: number; kind?: string; thin?: boolean }) {
  const pct = total ? Math.round(value / total * 100) : value
  return <div className={'bar ' + (kind || '') + (thin ? ' thin' : '')}><span style={{ width: pct + '%' }} /></div>
}

export function Avatar({ name, tone }: { name: string; tone?: string }) {
  const initials = name.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase()
  return <span className={'avatar ' + (tone || '')}>{initials}</span>
}

export function Delta({ value, suffix = '', invert = false }: { value: number | null; suffix?: string; invert?: boolean }) {
  if (value == null || value === 0) return <span className="delta flat" title="No change">±0{suffix}</span>
  const up = value > 0
  const good = invert ? !up : up
  return <span className={'delta ' + (good ? 'up' : 'down')} title="Change vs previous review">{up ? '▲' : '▼'} {Math.abs(value).toFixed(1)}{suffix}</span>
}

export function Modal({ open, onClose, title, icon, tone, children, footer }:
  { open: boolean; onClose: () => void; title: string; icon?: string; tone?: string; children: ReactNode; footer?: ReactNode }) {
  if (!open) return null
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-h">
          {icon && <span className={'modal-ic ' + (tone || '')}><Icon name={icon} size={20} /></span>}
          <h3>{title}</h3>
          <button className="btn quiet sm" onClick={onClose} aria-label="Close"><Icon name="x" size={18} /></button>
        </div>
        <div className="modal-b">{children}</div>
        {footer && <div className="modal-f">{footer}</div>}
      </div>
    </div>
  )
}
