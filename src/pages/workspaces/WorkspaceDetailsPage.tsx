import { useCallback, useState } from 'react'
import { ArrowLeft, Building2, MailPlus, Users } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/common/ErrorState'
import { LoadingSkeleton, TableSkeleton } from '../../components/common/LoadingSkeleton'
import { PageHeader } from '../../components/common/PageHeader'
import { InviteMemberModal } from '../../components/workspaces/InviteMemberModal'
import { useAsyncData } from '../../hooks/useAsyncData'
import { workspaceService } from '../../services/workspaceService'
import { isApiConfigured } from '../../services/api'
import { WORKSPACE_ROLE_LABELS } from '../../utils/constants'

export function WorkspaceDetailsPage() {
    const { workspaceId = '' } = useParams();
    const [showInvite, setShowInvite] = useState(false);
    const workspaceRequest = useCallback(() => workspaceService.get(workspaceId), [workspaceId]);
    const membersRequest = useCallback(() => workspaceService.listMembers(workspaceId), [workspaceId]);
    const workspace = useAsyncData(workspaceRequest, isApiConfigured && Boolean(workspaceId));
    const members = useAsyncData(membersRequest, isApiConfigured && Boolean(workspaceId));
    const reload = async () => { await Promise.all([workspace.reload(), members.reload()]) }
    if (!isApiConfigured) return <div className="space-y-6"><Link to="/workspaces" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ArrowLeft size={16} />Back to workspaces</Link><div className="card"><EmptyState icon={Building2} title="Workspace details are not connected" description="Configure VITE_API_BASE_URL to load workspace details and member records from your backend." /></div></div>
    if (workspace.isLoading) return <div className="space-y-7"><LoadingSkeleton className="h-8 w-56" /><div className="card p-6"><LoadingSkeleton className="h-5 w-40" /><LoadingSkeleton className="mt-3 h-4 w-full" /></div><div className="card"><TableSkeleton /></div></div>
    if (workspace.error || !workspace.data) return <div className="space-y-6"><Link to="/workspaces" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ArrowLeft size={16} />Back to workspaces</Link><div className="card"><ErrorState message={workspace.error || 'This workspace could not be found.'} onRetry={() => void reload()} /></div></div>
    const item = workspace.data
    return <div className="space-y-7"><Link to="/workspaces" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ArrowLeft size={16} />Back to workspaces</Link><PageHeader eyebrow="Workspace" title={item.name} description={item.description || 'No workspace description yet.'} actions={<button className="btn-primary" onClick={() => setShowInvite(true)}><MailPlus size={17} />Invite member</button>} /><section className="card p-5"><div className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-600"><Building2 size={21} /></span><div><h2 className="font-semibold text-slate-900">Workspace details</h2><p className="mt-1 text-sm text-slate-500">Keep this shared area clear and organized for your team.</p><Link to="/settings?tab=workspace" className="mt-3 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-700">Manage workspace settings</Link></div></div></section><section className="card overflow-hidden"><div className="flex items-center justify-between border-b px-5 py-4"><div><h2 className="font-semibold text-slate-900">Members</h2><p className="mt-0.5 text-xs text-slate-500">People who can access this workspace</p></div><Link to="/members" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Manage members</Link></div>{members.isLoading ? <TableSkeleton /> : members.error ? <ErrorState message={members.error} onRetry={() => void members.reload()} /> : !members.data?.data.length ? <EmptyState icon={Users} title="No members yet" description="Invite teammates to start collaborating in this workspace." action={<button className="btn-secondary" onClick={() => setShowInvite(true)}>Invite member</button>} /> : <div className="divide-y">{members.data.data.slice(0, 5).map(member => <div className="flex items-center gap-3 px-5 py-3.5" key={member.id}><span className="grid size-9 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{member.user.name.slice(0, 1).toUpperCase()}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-slate-800">{member.user.name}</span><span className="block truncate text-xs text-slate-500">{member.user.email}</span></span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold capitalize text-slate-600">{WORKSPACE_ROLE_LABELS[member.role]}</span></div>)}</div>}</section>{showInvite && <InviteMemberModal workspaceId={workspaceId} onClose={() => setShowInvite(false)} onInvited={() => { setShowInvite(false); void members.reload() }} />}</div>
}
