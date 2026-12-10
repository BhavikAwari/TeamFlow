import { ArrowLeft, FolderKanban } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ProjectForm } from '../../components/projects/ProjectForm'
import { useWorkspace } from '../../context/WorkspaceContext'
export function NewProjectPage() { const { activeWorkspace } = useWorkspace(); if (!activeWorkspace) return <div className="space-y-7"><Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ArrowLeft size={16}/>Back to projects</Link><div className="card"><EmptyState icon={FolderKanban} title="Choose a workspace first" description="Projects need a workspace to keep your team aligned." action={<Link to="/workspaces" className="btn-primary">Go to workspaces</Link>}/></div></div>; return <div className="mx-auto max-w-3xl space-y-7"><Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ArrowLeft size={16}/>Back to projects</Link><PageHeader eyebrow={activeWorkspace.name} title="Create project" description="Start with the essential details. You can add tasks and files next."/><ProjectForm workspaceId={activeWorkspace.id}/></div> }
