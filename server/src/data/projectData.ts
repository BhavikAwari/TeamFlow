
import { findWorkspaceByID } from './workspaceData.js'

type Project = {
  id: string
  workspaceId: string
  name: string
  key?: string
  description?: string
  status: 'planning' | 'active' | 'on_hold' | 'completed' | 'archived'
  startDate?: string
  deadline?: string
  memberIds: string[]
  progress?: number
  createdAt: string
  updatedAt: string
}

const projects: Project[] = [
  {
    id: 'p1',
    workspaceId: 'w1',
    name: 'Website Redesign',
    key: 'WEB',
    description: 'Redesign the company website',
    status: 'active',
    startDate: '2026-01-05T00:00:00.000Z',
    deadline: '2026-03-30T00:00:00.000Z',
    memberIds: ['m1', 'm2'],
    progress: 35,
    createdAt: '2026-01-05T00:00:00.000Z',
    updatedAt: '2026-01-10T00:00:00.000Z',
  },
  {
    id: 'p2',
    workspaceId: 'w1',
    name: 'Mobile Application',
    key: 'APP',
    description: 'Build the TeamFlow mobile application',
    status: 'planning',
    memberIds: ['m1'],
    progress: 0,
    createdAt: '2026-01-08T00:00:00.000Z',
    updatedAt: '2026-01-08T00:00:00.000Z',
  },
]

// Find projects by workspace ID
export const findProjectsByWorkspaceID = async (workspaceId: string) => {
  return projects.filter(
    (project) => project.workspaceId === workspaceId
  )
}

// Create a project inside a workspace
export const createProject = async ({
  workspaceId,
  name,
  description,
  status,
  startDate,
  deadline,
  memberIds,
}: {
  workspaceId: string
  name: string
  description?: string
  status: Project['status']
  startDate?: string
  deadline?: string
  memberIds: string[]
}) => {
  const workspace = await findWorkspaceByID(workspaceId)

  if (!workspace) {
    return undefined
  }

  const now = new Date().toISOString()

  const project: Project = {
    id: `p${Date.now()}`,
    workspaceId,
    name,
    status,
    memberIds,
    progress: 0,
    createdAt: now,
    updatedAt: now,
    ...(description !== undefined && { description }),
    ...(startDate !== undefined && { startDate }),
    ...(deadline !== undefined && { deadline }),
  }

  projects.push(project)

  return project
}

export const findProjectByID = (projectId: string) => {
  return projects.find((project) => project.id === projectId)
}

export const updateProjectByID = (
  projectId: string,
  updates: Partial<Omit<Project, 'id' | 'workspaceId' | 'createdAt'>>
) => {
  const project = projects.find((project) => project.id === projectId)

  if (!project) {
    return undefined
  }

  Object.assign(project, updates, {
    updatedAt: new Date().toISOString(),
  })

  return project
}

export const deleteProjectByID = (projectId: string) => {
  const projectIndex = projects.findIndex(
    (project) => project.id === projectId
  )

  if (projectIndex === -1) {
    return undefined
  }

  const [deletedProject] = projects.splice(projectIndex, 1)

  return deletedProject
}
