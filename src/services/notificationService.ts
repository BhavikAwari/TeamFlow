import api from './api'
import type { Notification, PaginatedResponse } from '../types'
export const notificationService = {
  list: async (page = 1) => (await api.get<PaginatedResponse<Notification>>('/notifications', { params: { page } })).data,
  markRead: async (notificationId: string) => (await api.patch<Notification>(`/notifications/${notificationId}`, { read: true })).data,
}
