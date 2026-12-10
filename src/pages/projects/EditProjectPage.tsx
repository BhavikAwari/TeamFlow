import { useCallback } from 'react'
import { ArrowLeft, FolderKanban } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { ProjectForm } from '../../components/projects/ProjectForm'
import { ErrorState } from '../../components/common/ErrorState'
import { EmptyState } from '../../components/common/EmptyState'
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton'
import { useAsyncData } from '../../hooks/useAsyncData'
import { projectService } from '../../services/projectService'
import { isApiConfigured } from '../../services/api'

export function EditProjectPage() {
  const { projectId = '' } = useParams()
  const request = useCallback(() => projectService.get(projectId), [projectId])
  const project = useAsyncData(request, isApiConfigured && Boolean(projectId))

  if (!isApiConfigured) return <div className="space-y-6"><Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ArrowLeft size={16}/>Back to projects</Link><div className="card"><EmptyState icon={FolderKanban} title="Project editing is not connected" description="Configure VITE_API_BASE_URL to load and update projects from your backend."/></div></div>
  if (project.isLoading) return <div className="mx-auto max-w-3xl space-y-6"><LoadingSkeleton className="h-5 w-36"/><LoadingSkeleton className="h-9 w-48"/><div className="card p-6"><LoadingSkeleton className="h-48 w-full"/></div></div>
  if (project.error || !project.data) return <div className="space-y-6"><Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ArrowLeft size={16}/>Back to projects</Link><div className="card"><ErrorState message={project.error || 'This project could not be found.'} onRetry={() => void project.reload()}/></div></div>

  return <div className="mx-auto max-w-3xl space-y-7"><Link to={`/projects/${projectId}`} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ArrowLeft size={16}/>Back to project</Link><PageHeader eyebrow="Project settings" title={`Edit ${project.data.name}`} description="Update the scope, timeline, and people involved."/><ProjectForm workspaceId={project.data.workspaceId} project={project.data}/></div>
}
