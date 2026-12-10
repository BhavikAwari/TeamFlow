import { X } from 'lucide-react'
import { useEffect } from 'react'

interface ModalProps { title: string; children: React.ReactNode; onClose: () => void; footer?: React.ReactNode; size?: 'sm' | 'md' }
export function Modal({ title, children, onClose, footer, size = 'md' }: ModalProps) {
  useEffect(() => { const close = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }; document.addEventListener('keydown', close); return () => document.removeEventListener('keydown', close) }, [onClose])
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <button className="absolute inset-0 cursor-default bg-slate-950/40" aria-label="Close dialog" onClick={onClose} />
    <div className={`relative z-10 w-full ${size === 'sm' ? 'max-w-md' : 'max-w-lg'} overflow-hidden rounded-xl bg-white shadow-xl`}>
      <div className="flex items-center justify-between border-b px-5 py-4"><h2 id="modal-title" className="text-base font-semibold text-slate-900">{title}</h2><button onClick={onClose} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900" aria-label="Close dialog"><X size={18} /></button></div>
      <div className="p-5">{children}</div>
      {footer && <div className="flex justify-end gap-2 border-t bg-slate-50 px-5 py-3">{footer}</div>}
    </div>
  </div>
}
