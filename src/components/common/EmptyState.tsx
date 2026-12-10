import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps { icon: LucideIcon; title: string; description: string; action?: React.ReactNode }
export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return <div className="flex min-h-56 flex-col items-center justify-center px-5 py-10 text-center">
    <div className="mb-4 grid size-12 place-items-center rounded-full bg-indigo-50 text-indigo-600"><Icon size={23} /></div>
    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
    <p className="mt-1.5 max-w-sm text-sm leading-6 text-slate-500">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
}
