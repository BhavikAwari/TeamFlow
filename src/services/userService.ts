import api from './api'
import type { User } from '../types'

export type ProfileInput = Pick<User, 'name' | 'jobTitle' | 'timezone'>

/** Current-profile endpoints remain optional and do not require a frontend login flow. */
export const userService = {
  getProfile: async () => (await api.get<User>('/users/me')).data,
  updateProfile: async (input: Partial<ProfileInput>) => (await api.patch<User>('/users/me', input)).data,
}
