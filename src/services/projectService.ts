import api from './api'
import type { PaginatedResponse, Project } from '../types'
export type ProjectInput = Pick<Project, 'name' | 'description' | 'status' | 'startDate' | 'deadline' | 'memberIds'>
export interface ProjectFilters { search?: string; status?: Project['status']; page?: number; pageSize?: number }
export const projectService = {
  list: async (workspaceId: string, filters: ProjectFilters = {}) => (await api.get<PaginatedResponse<Project>>(`/workspaces/${workspaceId}/projects`, { params: filters })).data,
  get: async (projectId: string) => (await api.get<Project>(`/projects/${projectId}`)).data,
  create: async (workspaceId: string, input: ProjectInput) => (await api.post<Project>(`/workspaces/${workspaceId}/projects`, input)).data,
  update: async (projectId: string, input: Partial<ProjectInput>) => (await api.patch<Project>(`/projects/${projectId}`, input)).data,
  remove: async (projectId: string) => { await api.delete(`/projects/${projectId}`) },
}
