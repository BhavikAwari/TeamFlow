import { Bell, ChevronDown, FolderKanban, LayoutDashboard, Menu, Settings, Users, X } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Logo } from '../common/Logo'
import { useWorkspace } from '../../context/WorkspaceContext'

const navigation = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/members', label: 'Team members', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function WorkspaceMenu() {
  const [open, setOpen] = useState(false)
  const { workspaces, activeWorkspace, setActiveWorkspace, isLoading } = useWorkspace()
  const navigate = useNavigate()

  return <div className="relative">
    <button onClick={() => setOpen(!open)} className="flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-left text-sm shadow-sm hover:border-slate-300" aria-expanded={open} aria-label="Select workspace">
      <span className="grid size-7 place-items-center rounded-md bg-indigo-100 text-xs font-bold text-indigo-700">{activeWorkspace?.name.slice(0, 1).toUpperCase() || '—'}</span>
      <span className="min-w-0 flex-1"><span className="block truncate font-semibold text-slate-800">{isLoading ? 'Loading workspaces…' : activeWorkspace?.name || 'No workspace selected'}</span><span className="block truncate text-xs text-slate-500">{activeWorkspace ? 'Current workspace' : 'Start collaborating'}</span></span>
      <ChevronDown size={16} className="text-slate-500"/>
    </button>
    {open && <>
      <button aria-label="Close workspace menu" className="fixed inset-0 z-10 cursor-default" onClick={() => setOpen(false)}/>
      <div className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-lg border bg-white p-1 shadow-lg">
        {workspaces.length ? workspaces.map(workspace => <button key={workspace.id} className={`w-full truncate rounded-md px-3 py-2 text-left text-sm ${workspace.id === activeWorkspace?.id ? 'bg-indigo-50 font-semibold text-indigo-700' : 'text-slate-700 hover:bg-slate-50'}`} onClick={() => { setActiveWorkspace(workspace); setOpen(false) }}>{workspace.name}</button>) : <p className="px-3 py-2 text-xs text-slate-500">No workspaces available.</p>}
        <button onClick={() => { setOpen(false); navigate('/workspaces') }} className="mt-1 flex w-full items-center rounded-md border-t px-3 py-2 text-left text-sm font-semibold text-indigo-600 hover:bg-indigo-50">Manage workspaces</button>
      </div>
    </>}
  </div>
}

export function Sidebar({ mobile, onClose }: { mobile?: boolean; onClose?: () => void }) {
  return <aside className={`${mobile ? 'flex h-full w-72' : 'hidden lg:flex lg:w-64'} flex-col border-r border-slate-200 bg-white px-3 py-4`}>
    <div className="flex items-center justify-between px-2"><Logo/>{mobile && <button className="rounded-md p-2 text-slate-500 hover:bg-slate-100" onClick={onClose} aria-label="Close navigation"><X size={19}/></button>}</div>
    <div className="mt-7"><WorkspaceMenu/></div>
    <nav aria-label="Main navigation" className="mt-6 space-y-1">{navigation.map(item => { const Icon = item.icon; return <NavLink end={item.end} key={item.to} to={item.to} onClick={onClose} className={({isActive}) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}><Icon size={19}/>{item.label}</NavLink> })}</nav>
    <div className="mt-auto border-t pt-3"><NavLink to="/notifications" onClick={onClose} className={({isActive}) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}><Bell size={19}/>Notifications</NavLink><p className="px-3 pt-3 text-xs leading-5 text-slate-500">Workspace access is managed by your connected backend.</p></div>
  </aside>
}

export function MobileNavButton({ onClick }: { onClick: () => void }) {
  return <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={onClick} aria-label="Open navigation"><Menu size={22}/></button>
}
