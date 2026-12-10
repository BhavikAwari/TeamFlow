import { useCallback, useEffect, useState } from 'react'
import { BellRing, Building2, KeyRound, ShieldCheck, UserRound } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { Spinner } from '../../components/common/Spinner'
import { ErrorState } from '../../components/common/ErrorState'
import { EmptyState } from '../../components/common/EmptyState'
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton'
import { useWorkspace } from '../../context/WorkspaceContext'
import { userService } from '../../services/userService'
import { workspaceService } from '../../services/workspaceService'
import { isApiConfigured, toApiError } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import { useAsyncData } from '../../hooks/useAsyncData'

type SettingsTab = 'profile' | 'account' | 'notifications' | 'workspace' | 'security'
const settingTabs: { id: SettingsTab; label: string; icon: typeof UserRound }[] = [
  { id: 'profile', label: 'Profile', icon: UserRound },
  { id: 'account', label: 'Account', icon: ShieldCheck },
  { id: 'notifications', label: 'Notifications', icon: BellRing },
  { id: 'workspace', label: 'Workspace', icon: Building2 },
  { id: 'security', label: 'Security', icon: KeyRound },
]

export function SettingsPage() {
  const { activeWorkspace, refreshWorkspaces } = useWorkspace()
  const [params, setParams] = useSearchParams()
  const rawTab = params.get('tab')
  const tab: SettingsTab = settingTabs.some(item => item.id === rawTab) ? rawTab as SettingsTab : 'profile'
  const { toast } = useToast()
  const profileRequest = useCallback(() => userService.getProfile(), [])
  const profileQuery = useAsyncData(profileRequest, isApiConfigured && tab === 'profile')
  const [profile, setProfile] = useState({ name: '', jobTitle: '', timezone: '' })
  const [workspace, setWorkspace] = useState({ name: activeWorkspace?.name || '', description: activeWorkspace?.description || '' })
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileSaveError, setProfileSaveError] = useState('')
  const [savingWorkspace, setSavingWorkspace] = useState(false)
  const [workspaceSaveError, setWorkspaceSaveError] = useState('')

  useEffect(() => {
    if (profileQuery.data) setProfile({ name: profileQuery.data.name, jobTitle: profileQuery.data.jobTitle || '', timezone: profileQuery.data.timezone || '' })
  }, [profileQuery.data])
  useEffect(() => setWorkspace({ name: activeWorkspace?.name || '', description: activeWorkspace?.description || '' }), [activeWorkspace])

  const saveProfile = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!profile.name.trim()) { toast('Your name is required.', 'error'); return }
    setProfileSaveError('')
    setSavingProfile(true)
    try {
      const updated = await userService.updateProfile({ name: profile.name.trim(), jobTitle: profile.jobTitle.trim() || undefined, timezone: profile.timezone || undefined })
      profileQuery.setData(updated)
      toast('Profile saved.', 'success')
    } catch (caught) {
      const message = toApiError(caught).message
      setProfileSaveError(message)
      toast(message, 'error')
    } finally {
      setSavingProfile(false)
    }
  }

  const saveWorkspace = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!activeWorkspace) return
    if (!workspace.name.trim()) { toast('Workspace name is required.', 'error'); return }
    setWorkspaceSaveError('')
    setSavingWorkspace(true)
    try {
      await workspaceService.update(activeWorkspace.id, { name: workspace.name.trim(), description: workspace.description.trim() || undefined })
      const refreshed = await refreshWorkspaces()
      if (!refreshed) {
        const message = 'Workspace settings were saved, but the refreshed workspace list could not be loaded. Try refreshing again.'
        setWorkspaceSaveError(message)
        toast(message, 'info')
        return
      }
      toast('Workspace settings saved.', 'success')
    } catch (caught) {
      const message = toApiError(caught).message
      setWorkspaceSaveError(message)
      toast(message, 'error')
    } finally {
      setSavingWorkspace(false)
    }
  }

  return <div className="max-w-5xl space-y-7">
    <PageHeader title="Settings" description="Manage profile information, workspace preferences, and service availability."/>
    <div className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)]">
      <nav className="flex gap-1 overflow-x-auto md:flex-col" aria-label="Settings sections">{settingTabs.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => setParams({ tab: item.id })} className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${tab === item.id ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}><Icon size={17}/>{item.label}</button> })}</nav>
      <section className="card p-5 sm:p-6">
        {tab === 'profile' && <ProfileSettings profile={profile} apiUnavailable={!isApiConfigured} hasProfileData={Boolean(profileQuery.data)} setProfile={setProfile} isLoading={profileQuery.isLoading} error={profileQuery.error} onRetry={() => void profileQuery.reload()} onSubmit={saveProfile} isSaving={savingProfile} saveError={profileSaveError}/>}
        {tab === 'account' && <UnavailableSettings title="Account access" description="Login, account registration, and sign-out controls have been removed from this frontend. Configure any account access rules in your backend or deployment layer."/>}
        {tab === 'notifications' && <div><h2 className="text-base font-semibold text-slate-900">Notification preferences</h2><p className="mt-1 text-sm text-slate-500">Choose how TeamFlow reaches you.</p><div className="mt-6 divide-y rounded-lg border"><PreferenceRow title="Task assignments" description="When a task is assigned to you."/><PreferenceRow title="Project activity" description="When projects you are part of are updated."/><PreferenceRow title="Workspace invitations" description="When you are invited to a workspace."/></div><p className="mt-4 text-xs leading-5 text-slate-500">Preference controls are disabled until a notification settings API is configured. No preferences are saved locally.</p></div>}
        {tab === 'workspace' && <form onSubmit={saveWorkspace}><h2 className="text-base font-semibold text-slate-900">Workspace settings</h2>{workspaceSaveError && <p role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-700">{workspaceSaveError}</p>}{activeWorkspace ? <><p className="mt-1 text-sm text-slate-500">Update the name and description for this shared workspace.</p><div className="mt-6 space-y-5"><div><label className="form-label" htmlFor="workspace-settings-name">Workspace name</label><input id="workspace-settings-name" className="form-input" value={workspace.name} onChange={event => setWorkspace(current => ({ ...current, name: event.target.value }))}/></div><div><label className="form-label" htmlFor="workspace-settings-description">Description <span className="font-normal text-slate-400">(optional)</span></label><textarea id="workspace-settings-description" className="form-input min-h-28 resize-y" value={workspace.description} onChange={event => setWorkspace(current => ({ ...current, description: event.target.value }))}/></div></div><button className="btn-primary mt-6" disabled={savingWorkspace}>{savingWorkspace && <Spinner/>}Save workspace</button></> : <div className="mt-6 rounded-lg border border-dashed p-6 text-center"><p className="text-sm text-slate-600">Choose or create a workspace before changing workspace settings.</p><Link className="btn-secondary mt-4" to="/workspaces">Go to workspaces</Link></div>}</form>}
        {tab === 'security' && <UnavailableSettings title="Security controls" description="Password reset, sign-in, and two-factor authentication interfaces have been removed with the frontend authentication flow. Configure these controls in your backend or identity provider."/>}
      </section>
    </div>
  </div>
}

function ProfileSettings({ profile, apiUnavailable, hasProfileData, setProfile, isLoading, error, onRetry, onSubmit, isSaving, saveError }: { profile: { name: string; jobTitle: string; timezone: string }; apiUnavailable: boolean; hasProfileData: boolean; setProfile: React.Dispatch<React.SetStateAction<{ name: string; jobTitle: string; timezone: string }>>; isLoading: boolean; error: string | null; onRetry: () => void; onSubmit: (event: React.FormEvent) => void; isSaving: boolean; saveError: string }) {
  if (apiUnavailable) return <EmptyState icon={UserRound} title="Profile service is not connected" description="Configure VITE_API_BASE_URL to load and update profile information from your backend."/>
  if (isLoading) return <div className="space-y-4"><LoadingSkeleton className="h-6 w-28"/><LoadingSkeleton className="h-20 w-full"/><LoadingSkeleton className="h-10 w-32"/></div>
  if (error) return <ErrorState message={error} onRetry={onRetry}/>
  if (!hasProfileData) return <EmptyState icon={UserRound} title="No profile data is available" description="The connected profile service did not return a profile to display." action={<button className="btn-secondary" onClick={onRetry}>Try again</button>}/>
  return <form onSubmit={onSubmit}><h2 className="text-base font-semibold text-slate-900">Profile</h2><p className="mt-1 text-sm text-slate-500">This information is loaded from the connected profile service.</p>{saveError && <p role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-700">{saveError}</p>}<div className="mt-6 grid gap-5"><div><label className="form-label" htmlFor="profile-name">Full name</label><input id="profile-name" className="form-input" value={profile.name} onChange={event => setProfile(current => ({ ...current, name: event.target.value }))}/></div><div><label className="form-label" htmlFor="profile-title">Job title <span className="font-normal text-slate-400">(optional)</span></label><input id="profile-title" className="form-input" placeholder="e.g. Product designer" value={profile.jobTitle} onChange={event => setProfile(current => ({ ...current, jobTitle: event.target.value }))}/></div><div><label className="form-label" htmlFor="profile-timezone">Timezone <span className="font-normal text-slate-400">(optional)</span></label><select id="profile-timezone" className="form-input" value={profile.timezone} onChange={event => setProfile(current => ({ ...current, timezone: event.target.value }))}><option value="">Select a timezone</option><option value="Asia/Kolkata">India Standard Time (UTC+05:30)</option><option value="UTC">UTC</option><option value="America/New_York">Eastern Time</option><option value="Europe/London">United Kingdom Time</option><option value="Asia/Singapore">Singapore Time</option></select></div></div><button className="btn-primary mt-6" disabled={isSaving}>{isSaving && <Spinner/>}Save profile</button></form>
}

function UnavailableSettings({ title, description }: { title: string; description: string }) {
  return <div><h2 className="text-base font-semibold text-slate-900">{title}</h2><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p><div className="mt-6 rounded-lg border border-dashed bg-slate-50 p-5 text-sm text-slate-500">This area has no frontend controls by design.</div></div>
}

function PreferenceRow({ title, description }: { title: string; description: string }) {
  return <div className="flex items-center justify-between gap-4 px-4 py-4"><span><span className="block text-sm font-semibold text-slate-800">{title}</span><span className="mt-0.5 block text-xs text-slate-500">{description}</span></span><input type="checkbox" disabled aria-label={`${title} notifications are coming soon`} className="size-4 rounded border-slate-300 text-indigo-600"/></div>
}
