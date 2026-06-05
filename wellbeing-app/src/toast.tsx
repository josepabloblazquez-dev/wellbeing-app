import { useEffect, useState } from 'react'
import { Icon } from './ui'

let __toastId = 0
export function toast(msg: string, kind: 'success' | 'error' | 'info' = 'success') {
  window.dispatchEvent(new CustomEvent('app-toast', { detail: { msg, kind, id: ++__toastId } }))
}

interface ToastItem { id: number; msg: string; kind: 'success' | 'error' | 'info' }

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([])
  useEffect(() => {
    const on = (e: Event) => {
      const t = (e as CustomEvent).detail as ToastItem
      setItems((x) => [...x, t])
      setTimeout(() => setItems((x) => x.filter((i) => i.id !== t.id)), 3800)
    }
    window.addEventListener('app-toast', on)
    return () => window.removeEventListener('app-toast', on)
  }, [])
  return (
    <div className="toaster">
      {items.map((t) => (
        <div key={t.id} className={'toast ' + t.kind}>
          <Icon name={({ success: 'checkCircle', error: 'alert', info: 'info' } as Record<string, string>)[t.kind] || 'info'} size={18} />
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  )
}
