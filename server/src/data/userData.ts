type User = {
  id: string
  name: string
  email: string
  avatarUrl?: string
  jobTitle?: string
  timezone?: string
  createdAt: string
}

const currentUser: User = {
  id: 'm1',
  name: 'Alex Morgan',
  email: 'alex@example.com',
  jobTitle: 'Product Designer',
  timezone: 'Asia/Kolkata',
  createdAt: '2026-01-01T00:00:00.000Z',
}

export const findCurrentUser = async () => {
  return currentUser
}

export const updateCurrentUser = async (
  updates: Partial<User>
) => {
  Object.assign(currentUser, updates)

  return currentUser
}