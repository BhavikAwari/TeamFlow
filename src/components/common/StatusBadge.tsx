import type { ProjectStatus, TaskPriority, TaskStatus } from '../../types'
import { PROJECT_STATUS_LABELS, TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '../../utils/constants'

const taskStatusColors: Record<TaskStatus, string> = { todo: 'bg-slate-100 text-slate-700', in_progress: 'bg-blue-50 text-blue-700', in_review: 'bg-amber-50 text-amber-700', completed: 'bg-emerald-50 text-emerald-700' }
const priorityColors: Record<TaskPriority, string> = { low: 'bg-slate-100 text-slate-600', medium: 'bg-blue-50 text-blue-700', high: 'bg-orange-50 text-orange-700', urgent: 'bg-rose-50 text-rose-700' }
const projectColors: Record<ProjectStatus, string> = { planning: 'bg-violet-50 text-violet-700', active: 'bg-blue-50 text-blue-700', on_hold: 'bg-amber-50 text-amber-700', completed: 'bg-emerald-50 text-emerald-700', archived: 'bg-slate-100 text-slate-600' }
export function TaskStatusBadge({ status }: { status: TaskStatus }) { return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${taskStatusColors[status]}`}>{TASK_STATUS_LABELS[status]}</span> }
export function PriorityBadge({ priority }: { priority: TaskPriority }) { return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${priorityColors[priority]}`}>{TASK_PRIORITY_LABELS[priority]}</span> }
export function ProjectStatusBadge({ status }: { status: ProjectStatus }) { return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${projectColors[status]}`}>{PROJECT_STATUS_LABELS[status]}</span> }
