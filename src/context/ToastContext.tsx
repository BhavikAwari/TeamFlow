import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { createContext, useCallback, useContext, useState } from 'react'

type ToastKind = 'success' | 'error' | 'info'
type Toast = { id: number; message: string; kind: ToastKind }
interface ToastContextShape { toast: (message: string, kind?: ToastKind) => void }
const ToastContext = createContext<ToastContextShape | undefined>(undefined)
const style: Record<ToastKind, { icon: typeof CheckCircle2; colors: string }> = { success: { icon: CheckCircle2, colors: 'border-emerald-200 bg-emerald-50 text-emerald-800' }, error: { icon: XCircle, colors: 'border-rose-200 bg-rose-50 text-rose-800' }, info: { icon: Info, colors: 'border-indigo-200 bg-indigo-50 text-indigo-800' } }
export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([])
    const toast = useCallback((message: string, kind: ToastKind = 'info') => { const id = Date.now(); setToasts(current => [...current, { id, message, kind }]); window.setTimeout(() => setToasts(current => current.filter(item => item.id !== id)), 5000) }, [])
    return <ToastContext.Provider value={{ toast }}>{children}<div className="pointer-events-none fixed right-4 top-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2" aria-live="polite">{toasts.map(item => { const value = style[item.kind]; const Icon = value.icon; return <div key={item.id} className={`pointer-events-auto flex items-start gap-3 rounded-lg border p-3 text-sm shadow-lg ${value.colors}`}><Icon size={18} className="mt-0.5 shrink-0" /><p className="flex-1 font-medium">{item.message}</p><button onClick={() => setToasts(current => current.filter(toast => toast.id !== item.id))} aria-label="Dismiss message"><X size={16} /></button></div> })}</div></ToastContext.Provider>
}
export function useToast() { const context = useContext(ToastContext); if (!context) throw new Error('useToast must be used within ToastProvider'); return context }
