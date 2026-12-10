import api from './api'
import type { Comment, PaginatedResponse } from '../types'
export const commentService = {
  list: async (taskId: string) => (await api.get<PaginatedResponse<Comment>>(`/tasks/${taskId}/comments`)).data,
  create: async (taskId: string, body: string) => (await api.post<Comment>(`/tasks/${taskId}/comments`, { body })).data,
  update: async (commentId: string, body: string) => (await api.patch<Comment>(`/comments/${commentId}`, { body })).data,
  remove: async (commentId: string) => { await api.delete(`/comments/${commentId}`) },
}
