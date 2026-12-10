import { useCallback, useState } from 'react'
import { FolderKanban, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/common/ErrorState'
import { LoadingSkeleton, TableSkeleton } from '../../components/common/LoadingSkeleton'
import { PageHeader } from '../../components/common/PageHeader'
import { Pagination } from '../../components/common/Pagination'
import { ProjectStatusBadge } from '../../components/common/StatusBadge'
import { useWorkspace } from '../../context/WorkspaceContext'
import { useAsyncData } from '../../hooks/useAsyncData'
import { projectService } from '../../services/projectService'
import { PROJECT_STATUS_LABELS } from '../../utils/constants'
import { formatDate } from '../../utils/formatters'
import type { ProjectStatus } from '../../types'

export function ProjectsPage() {
    const { activeWorkspace, isLoading: workspaceLoading } = useWorkspace();
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState<ProjectStatus | ''>('');
    const [page, setPage] = useState(1);
    const request = useCallback(() => activeWorkspace ? projectService.list(activeWorkspace.id, { search: search || undefined, status: status || undefined, page, pageSize: 10 }) : Promise.resolve(null), [activeWorkspace, search, status, page]);
    const projects = useAsyncData(request, Boolean(activeWorkspace));
    const setQuery = (value: string) => { setSearch(value); setPage(1) };
    const setFilter = (value: ProjectStatus | '') => { setStatus(value); setPage(1) }
    if (workspaceLoading) return <div className="space-y-7">
        <LoadingSkeleton className="h-9 w-40" />
        <div className="card">
            <TableSkeleton />
        </div>
    </div>
    if (!activeWorkspace) return <div className="space-y-7">
        <PageHeader title="Projects" description="Plan, track, and deliver your team’s work." />
        <div className="card">
            <EmptyState icon={FolderKanban} title="Choose a workspace first" description="Create or switch to a workspace to see and manage its projects." />
        </div>
    </div>
    const data = projects.data
    return <div className="space-y-7">
        <PageHeader eyebrow={activeWorkspace.name} title="Projects" description="Plan, track, and deliver your team’s work." actions={<Link to="/projects/new" className="btn-primary">
            <Plus size={17} />New project</Link>} />
        <section className="card overflow-hidden">
            <div className="grid gap-3 border-b p-4 md:grid-cols-[minmax(0,1fr)_180px]">
                <label className="relative">
                    <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input className="form-input pl-9" placeholder="Search projects" value={search} onChange={event => setQuery(event.target.value)} aria-label="Search projects" />
                </label>
                <label className="relative">
                    <SlidersHorizontal size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select className="form-input pl-9" value={status} onChange={event => setFilter(event.target.value as ProjectStatus | '')} aria-label="Filter projects by status">
                        <option value="">All statuses</option>{(Object.keys(PROJECT_STATUS_LABELS) as ProjectStatus[]).map(value => <option key={value} value={value}>{PROJECT_STATUS_LABELS[value]}</option>)}
                    </select>
                </label>
            </div>{projects.isLoading ? <TableSkeleton /> : projects.error ? <ErrorState message={projects.error} onRetry={() => void projects.reload()} /> : !data?.data.length ? <EmptyState icon={FolderKanban} title={search || status ? 'No projects match these filters' : 'You haven’t created any projects yet'} description={search || status ? 'Try changing your search or filters.' : 'Create your first project to get started.'} action={!search && !status ? <Link to="/projects/new" className="btn-secondary">Create project</Link> : undefined} /> : <><div className="hidden grid-cols-[minmax(0,1fr)_125px_150px_130px] gap-4 border-b bg-slate-50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 md:grid">
                <span>Project</span>
                <span>Status</span>
                <span>Deadline</span>
                <span>Progress</span>
            </div>
                <div className="divide-y">{data.data.map(project => <Link to={`/projects/${project.id}`} key={project.id} className="grid gap-3 px-5 py-4 hover:bg-slate-50 md:grid-cols-[minmax(0,1fr)_125px_150px_130px] md:items-center md:gap-4">
                    <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-slate-800">{project.name}</span>
                        <span className="mt-0.5 block truncate text-xs text-slate-500">{project.description || 'No description'}</span>
                    </span>
                    <span>
                        <ProjectStatusBadge status={project.status} />
                    </span>
                    <span className="text-sm text-slate-600">{formatDate(project.deadline)}</span>
                    <span className="flex items-center gap-2">{project.progress === undefined ? <span className="text-xs text-slate-500">No data</span> : <>
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                            <span className="block h-full rounded-full bg-indigo-600" style={{ width: `${project.progress}%` }} />
                        </span>
                        <span className="text-xs font-semibold text-slate-600">{project.progress}%</span></>}
                    </span>
                </Link>)}
                </div>
                <Pagination page={data.meta.page} totalPages={data.meta.totalPages} total={data.meta.total} onPageChange={setPage} />
            </>}
        </section>
    </div>
}
