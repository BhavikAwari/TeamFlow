export type ID = string
export type ISODateString = string

export interface User {
  id: ID
  name: string
  email: string
  avatarUrl?: string
  jobTitle?: string
  timezone?: string
  createdAt: ISODateString
}

export interface Workspace {
  id: ID
  name: string
  slug: string
  description?: string
  logoUrl?: string
  createdAt: ISODateString
  updatedAt: ISODateString
}

export type WorkspaceRole = 'owner' | 'admin' | 'member' | 'viewer'
export type MembershipStatus = 'active' | 'invited' | 'suspended'

export interface WorkspaceMember {
  id: ID
  workspaceId: ID
  user: User
  role: WorkspaceRole
  status: MembershipStatus
  joinedAt?: ISODateString
}

export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed' | 'archived'

export interface Project {
  id: ID
  workspaceId: ID
  name: string
  key?: string
  description?: string
  status: ProjectStatus
  startDate?: ISODateString
  deadline?: ISODateString
  memberIds: ID[]
  progress?: number
  createdAt: ISODateString
  updatedAt: ISODateString
}

export type TaskStatus = 'todo' | 'in_progress' | 'in_review' | 'completed'
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface Task {
  id: ID
  projectId: ID
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  assigneeId?: ID
  reporterId?: ID
  dueDate?: ISODateString
  position?: number
  createdAt: ISODateString
  updatedAt: ISODateString
}

export interface Comment {
  id: ID
  taskId: ID
  author: User
  body: string
  createdAt: ISODateString
  updatedAt?: ISODateString
}

export interface Attachment {
  id: ID
  projectId: ID
  taskId?: ID
  filename: string
  mimeType: string
  sizeBytes: number
  uploadedBy: User
  uploadedAt: ISODateString
  downloadUrl?: string
}

export interface Notification {
  id: ID
  type: string
  title: string
  body?: string
  readAt?: ISODateString
  createdAt: ISODateString
}

export interface ActivityLog {
  id: ID
  actor?: User
  action: string
  resourceType: string
  resourceId?: ID
  createdAt: ISODateString
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: { page: number; pageSize: number; total: number; totalPages: number }
}

export interface ApiError {
  message: string
  status?: number
  fieldErrors?: Record<string, string>
}
