
type Task = {
  id: string
  projectId: string
  title: string
  description?: string
  status: 'todo' | 'in_progress' | 'in_review' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  assigneeId?: string
  reporterId?: string
  dueDate?: string
  position?: number
  createdAt: string
  updatedAt: string
}

const tasks: Task[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'Design homepage',
    description: 'Create the homepage layout',
    status: 'in_progress',
    priority: 'high',
    assigneeId: 'm1',
    reporterId: 'm1',
    dueDate: '2026-12-20T00:00:00.000Z',
    position: 1,
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Build navigation menu',
    status: 'todo',
    priority: 'medium',
    assigneeId: 'm2',
    reporterId: 'm1',
    position: 2,
    createdAt: '2026-12-02T00:00:00.000Z',
    updatedAt: '2026-12-02T00:00:00.000Z',
  },
  {
    id: 't3',
    projectId: 'p2',
    title: 'Create mobile wireframes',
    status: 'in_review',
    priority: 'urgent',
    assigneeId: 'm1',
    reporterId: 'm2',
    position: 1,
    createdAt: '2026-12-03T00:00:00.000Z',
    updatedAt: '2026-12-03T00:00:00.000Z',
  },
]

// Find all tasks belonging to a project
export const findTasksByProjectID = async (projectId: string) => {
  return tasks.filter((task) => task.projectId === projectId)
}

export const createTask = async({
  projectId,
  title,
  description,
  status,
  priority,
  assigneeId,
  reporterId,
  dueDate,
  position,
} : {
  projectId: string
  title: string
  description?: string
  status: Task['status']
  priority: Task['priority']
  assigneeId?: string
  reporterId?: string
  dueDate?: string
  position?: number
}) => {
  const now = new Date().toISOString()

  const task : Task = {
    id :`t${Date.now()}`,
    projectId,
    title,
    status,
    priority,
    createdAt: now,
    updatedAt: now,
    position: position ?? (
      tasks.filter((task) => task.projectId === projectId).length+1
    ),
    ...(description !== undefined && {description}),
    ...(assigneeId !== undefined && {assigneeId}),
    ...(reporterId !== undefined && {reporterId}),
    ...(dueDate !== undefined && {dueDate}),
  }

  tasks.push(task)

  return task
}

export const updateTaskByID = async (
  taskId: string,
  updates: Partial<
    Pick<
      Task,
      | 'title'
      | 'description'
      | 'status'
      | 'priority'
      | 'assigneeId'
      | 'reporterId'
      | 'dueDate'
      | 'position'
    >
  >,
) => {
  const taskIndex = tasks.findIndex((task) => task.id === taskId)

  if (taskIndex === -1) {
    return undefined
  }

  const existingTask = tasks[taskIndex]

  if (!existingTask) {
    return undefined
  }

  const updatedTask: Task = {
    ...existingTask,
    ...updates,
    updatedAt: new Date().toISOString(),
  }

  tasks[taskIndex] = updatedTask

  return updatedTask
}

export const deleteTaskByID = async (taskId: string) => {
  const taskIndex = tasks.findIndex((task) => task.id === taskId)

  if (taskIndex === -1) {
    return undefined
  }

  const deletedTask = tasks.splice(taskIndex, 1)

  return deletedTask[0]
}

export const findTaskByID = async (taskId: string) => {
  return tasks.find((task) => task.id === taskId)
}