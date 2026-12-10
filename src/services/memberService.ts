import api from './api'
import type { PaginatedResponse, WorkspaceMember, WorkspaceRole } from '../types'
export const memberService = {
  list: async (workspaceId: string, search = '') => (await api.get<PaginatedResponse<WorkspaceMember>>(`/workspaces/${workspaceId}/members`, { params: { search } })).data,
  updateRole: async (workspaceId: string, memberId: string, role: WorkspaceRole) => (await api.patch<WorkspaceMember>(`/workspaces/${workspaceId}/members/${memberId}`, { role })).data,
  remove: async (workspaceId: string, memberId: string) => { await api.delete(`/workspaces/${workspaceId}/members/${memberId}`) },
}
