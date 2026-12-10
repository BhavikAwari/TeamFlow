import api from './api'
import type { PaginatedResponse, Task } from '../types'
export type TaskInput = Pick<Task, 'title' | 'description' | 'status' | 'priority' | 'assigneeId' | 'dueDate'>
export const taskService = {
  list: async (projectId: string) => (await api.get<PaginatedResponse<Task>>(`/projects/${projectId}/tasks`)).data,
  create: async (projectId: string, input: TaskInput) => (await api.post<Task>(`/projects/${projectId}/tasks`, input)).data,
  update: async (taskId: string, input: Partial<TaskInput>) => (await api.patch<Task>(`/tasks/${taskId}`, input)).data,
  remove: async (taskId: string) => { await api.delete(`/tasks/${taskId}`) },
}
