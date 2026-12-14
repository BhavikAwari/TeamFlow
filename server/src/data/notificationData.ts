type Notification = {
  id: string
  type: string
  title: string
  body?: string
  readAt?: string
  createdAt: string
}

const notifications: Notification[] = [
  {
    id: 'n1',
    type: 'task_assigned',
    title: 'New task assigned',
    body: 'Alex assigned you to Design homepage.',
    createdAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'n2',
    type: 'comment_added',
    title: 'New comment',
    body: 'Sarah commented on Build navigation menu.',
    createdAt: '2026-12-11T11:00:00.000Z',
  },
  {
    id: 'n3',
    type: 'project_updated',
    title: 'Project updated',
    body: 'Website Redesign was updated.',
    readAt: '2026-12-12T09:00:00.000Z',
    createdAt: '2026-12-12T08:00:00.000Z',
  },
]

export const findNotifications = async() => {
    return notifications
}

export const markNotificationAsRead = async (notificationId: string) => {
  const notificationIndex = notifications.findIndex(
    (notification) => notification.id === notificationId
  )

  if (notificationIndex === -1) {
    return undefined
  }

  const notification = notifications[notificationIndex]

  if (!notification) {
    return undefined
  }

  notification.readAt = new Date().toISOString()

  return notification
}