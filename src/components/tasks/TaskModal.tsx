import { useEffect, useState } from 'react'
import { Modal } from '../common/Modal'
import { Spinner } from '../common/Spinner'
import { taskService } from '../../services/taskService'
import { toApiError } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '../../utils/constants'
import { toDateInput } from '../../utils/formatters'
import type { Task, TaskPriority, TaskStatus, WorkspaceMember } from '../../types'

interface Props {
  projectId: string
  members: WorkspaceMember[]
  membersLoading?: boolean
  membersError?: string | null
  task?: Task
  onClose: () => void
  onSaved: (task: Task) => void
}

export function TaskModal({ projectId, members, membersLoading = false, membersError, task, onClose, onSaved }: Props) {
  const { toast } = useToast()
  const [values, setValues] = useState({ title: task?.title || '', description: task?.description || '', status: task?.status || 'todo' as TaskStatus, priority: task?.priority || 'medium' as TaskPriority, assigneeId: task?.assigneeId || '', dueDate: toDateInput(task?.dueDate) })
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const assigneesUnavailable = membersLoading || Boolean(membersError)

  useEffect(() => {
    if (task) setValues({ title: task.title, description: task.description || '', status: task.status, priority: task.priority, assigneeId: task.assigneeId || '', dueDate: toDateInput(task.dueDate) })
  }, [task])

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!values.title.trim()) { setError('Task title is required.'); return }
    setError('')
    setIsSaving(true)
    const payload = { title: values.title.trim(), description: values.description.trim() || undefined, status: values.status, priority: values.priority, assigneeId: values.assigneeId || undefined, dueDate: values.dueDate || undefined }
    try {
      const saved = task ? await taskService.update(task.id, payload) : await taskService.create(projectId, payload)
      toast(task ? 'Task updated.' : 'Task created.', 'success')
      onSaved(saved)
    } catch (caught) {
      setError(toApiError(caught).message)
    } finally {
      setIsSaving(false)
    }
  }

  return <Modal title={task ? 'Edit task' : 'Create task'} onClose={onClose} footer={<><button className="btn-secondary" onClick={onClose} disabled={isSaving}>Cancel</button><button className="btn-primary" form="task-form" disabled={isSaving}>{isSaving && <Spinner/>}{task ? 'Save changes' : 'Create task'}</button></>}>
    <form id="task-form" onSubmit={submit} noValidate className="space-y-4">
      <div><label className="form-label" htmlFor="task-title">Task title</label><input id="task-title" autoFocus className="form-input" placeholder="What needs to be done?" value={values.title} onChange={event => setValues(current => ({ ...current, title: event.target.value }))} aria-invalid={Boolean(error)}/>{error && <p className="form-error" role="alert">{error}</p>}</div>
      <div><label className="form-label" htmlFor="task-description">Description <span className="font-normal text-slate-400">(optional)</span></label><textarea id="task-description" className="form-input min-h-24 resize-y" placeholder="Add useful context or acceptance criteria." value={values.description} onChange={event => setValues(current => ({ ...current, description: event.target.value }))}/></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="form-label" htmlFor="task-status">Status</label><select id="task-status" className="form-input" value={values.status} onChange={event => setValues(current => ({ ...current, status: event.target.value as TaskStatus }))}>{(Object.keys(TASK_STATUS_LABELS) as TaskStatus[]).map(value => <option key={value} value={value}>{TASK_STATUS_LABELS[value]}</option>)}</select></div>
        <div><label className="form-label" htmlFor="task-priority">Priority</label><select id="task-priority" className="form-input" value={values.priority} onChange={event => setValues(current => ({ ...current, priority: event.target.value as TaskPriority }))}>{(Object.keys(TASK_PRIORITY_LABELS) as TaskPriority[]).map(value => <option key={value} value={value}>{TASK_PRIORITY_LABELS[value]}</option>)}</select></div>
        <div><label className="form-label" htmlFor="task-assignee">Assignee</label>{assigneesUnavailable && <p className="mb-1.5 text-xs text-amber-700">{membersLoading ? 'Loading workspace members…' : 'Assignee choices are unavailable until team members can be loaded.'}</p>}<select id="task-assignee" className="form-input" value={values.assigneeId} onChange={event => setValues(current => ({ ...current, assigneeId: event.target.value }))} disabled={assigneesUnavailable}>{assigneesUnavailable ? <option value={values.assigneeId}>{values.assigneeId ? 'Current assignee unavailable' : 'Assignees unavailable'}</option> : <><option value="">Unassigned</option>{members.filter(member => member.status === 'active').map(member => <option key={member.id} value={member.id}>{member.user.name}</option>)}</>}</select></div>
        <div><label className="form-label" htmlFor="task-deadline">Deadline</label><input id="task-deadline" type="date" className="form-input" value={values.dueDate} onChange={event => setValues(current => ({ ...current, dueDate: event.target.value }))}/></div>
      </div>
    </form>
  </Modal>
}
