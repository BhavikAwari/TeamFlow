import api from './api'
import type { Attachment, PaginatedResponse } from '../types'
export const fileService = {
  list: async (projectId: string) => (await api.get<PaginatedResponse<Attachment>>(`/projects/${projectId}/files`)).data,
  upload: async (projectId: string, file: File) => {
    const body = new FormData(); body.append('file', file)
    return (await api.post<Attachment>(`/projects/${projectId}/files`, body, { headers: { 'Content-Type': 'multipart/form-data' } })).data
  },
  remove: async (attachmentId: string) => { await api.delete(`/files/${attachmentId}`) },
}
