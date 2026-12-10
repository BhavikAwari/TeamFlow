export function LoadingSkeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-slate-200 ${className}`} />
}

export function TableSkeleton({ rows = 4 }: { rows?: number }) {
  return <div className="space-y-4 p-5">{Array.from({ length: rows }, (_, index) => <div className="flex gap-4" key={index}><LoadingSkeleton className="h-10 flex-1" /><LoadingSkeleton className="h-10 w-28" /><LoadingSkeleton className="h-10 w-20" /></div>)}</div>
}
