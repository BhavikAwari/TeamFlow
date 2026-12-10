import api from './api'
import type { ActivityLog, Project, Task } from '../types'

/** Shape expected from the future dashboard endpoint. No client-side fixture data is used. */
export interface DashboardData {
  totals: { projects: number; myTasks: number; completedTasks: number; overdueTasks: number }
  recentProjects: Project[]
  recentActivity: ActivityLog[]
  taskStatusCounts: Partial<Record<Task['status'], number>>
}
export const dashboardService = {
  get: async (workspaceId: string) => (await api.get<DashboardData>(`/workspaces/${workspaceId}/dashboard`)).data,
}
