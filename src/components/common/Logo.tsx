import { Layers3 } from 'lucide-react'

export function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="flex items-center gap-2.5" aria-label="TeamFlow">
    <span className="grid size-8 place-items-center rounded-lg bg-indigo-600 text-white shadow-sm"><Layers3 size={18} strokeWidth={2.5} /></span>
    {!compact && <span className="text-lg font-bold tracking-tight text-slate-900">TeamFlow</span>}
  </div>
}
