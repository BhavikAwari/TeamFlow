import { useCallback, useState } from 'react'
import { Bell, Check } from 'lucide-react'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/common/ErrorState'
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton'
import { PageHeader } from '../../components/common/PageHeader'
import { useAsyncData } from '../../hooks/useAsyncData'
import { notificationService } from '../../services/notificationService'
import { isApiConfigured, toApiError } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../utils/formatters'

export function NotificationsPage() {
  const { toast } = useToast()
  const [actionError, setActionError] = useState('')
  const request = useCallback(() => notificationService.list(), [])
  const apiUnavailable = !isApiConfigured
  const notifications = useAsyncData(request, isApiConfigured)

  const markRead = async (id: string) => {
    setActionError('')
    try {
      const updated = await notificationService.markRead(id)
      notifications.setData(current => current ? { ...current, data: current.data.map(item => item.id === id ? updated : item) } : current)
    } catch (caught) {
      const message = toApiError(caught).message
      setActionError(message)
      toast(message, 'error')
    }
  }

  const data = notifications.data?.data || []

  if (apiUnavailable) return <div className="max-w-3xl space-y-7"><PageHeader title="Notifications" description="Updates that need your attention."/><div className="card"><EmptyState icon={Bell} title="Notifications are not connected" description="Configure VITE_API_BASE_URL to load and manage notifications from your backend."/></div></div>

  return <div className="max-w-3xl space-y-7">
    <PageHeader title="Notifications" description="Updates that need your attention."/>
    {actionError && <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-700">{actionError}</div>}
    {notifications.isLoading ? <div className="card space-y-4 p-5">{[0,1,2].map(index => <LoadingSkeleton key={index} className="h-14 w-full"/>)}</div> : notifications.error ? <div className="card"><ErrorState message={notifications.error} onRetry={() => void notifications.reload()}/></div> : !data.length ? <div className="card"><EmptyState icon={Bell} title="You’re all caught up" description="New project, task, and workspace updates will appear here."/></div> : <section className="card divide-y overflow-hidden">{data.map(notification => <article className={`flex gap-4 p-5 ${notification.readAt ? 'bg-white' : 'bg-indigo-50/40'}`} key={notification.id}><span className="grid size-9 shrink-0 place-items-center rounded-full bg-indigo-50 text-indigo-600"><Bell size={17}/></span><div className="min-w-0 flex-1"><h2 className="text-sm font-semibold text-slate-800">{notification.title}</h2>{notification.body && <p className="mt-1 text-sm text-slate-600">{notification.body}</p>}<p className="mt-1.5 text-xs text-slate-500">{formatDate(notification.createdAt)}</p></div>{!notification.readAt && <button className="rounded-md p-2 text-slate-400 hover:bg-white hover:text-indigo-600" onClick={() => void markRead(notification.id)} title="Mark as read" aria-label={`Mark ${notification.title} as read`}><Check size={17}/></button>}</article>)}</section>}
  </div>
}
