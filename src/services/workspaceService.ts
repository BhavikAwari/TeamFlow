import api from './api'
import type { PaginatedResponse, Workspace, WorkspaceMember } from '../types'
export type WorkspaceInput = Pick<Workspace, 'name' | 'description'>
export const workspaceService = {
  list: async () => (await api.get<PaginatedResponse<Workspace>>('/workspaces')).data,
  get: async (workspaceId: string) => (await api.get<Workspace>(`/workspaces/${workspaceId}`)).data,
  create: async (input: WorkspaceInput) => (await api.post<Workspace>('/workspaces', input)).data,
  update: async (workspaceId: string, input: Partial<WorkspaceInput>) => (await api.patch<Workspace>(`/workspaces/${workspaceId}`, input)).data,
  listMembers: async (workspaceId: string) => (await api.get<PaginatedResponse<WorkspaceMember>>(`/workspaces/${workspaceId}/members`)).data,
  inviteMember: async (workspaceId: string, email: string, role: WorkspaceMember['role']) => (await api.post<WorkspaceMember>(`/workspaces/${workspaceId}/members/invitations`, { email, role })).data,
}
