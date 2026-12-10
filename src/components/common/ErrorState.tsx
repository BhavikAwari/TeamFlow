import { TriangleAlert } from 'lucide-react'
import { EmptyState } from './EmptyState'

export function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  return <div role="alert" aria-live="assertive"><EmptyState icon={TriangleAlert} title="Something didn’t load" description={message || 'Please try again.'} action={onRetry ? <button onClick={onRetry} className="btn-secondary">Try again</button> : undefined}/></div>
}
