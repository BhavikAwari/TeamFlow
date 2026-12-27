
import prisma from '../db.js'

type ProjectStatus =
  | 'planning'
  | 'active'
  | 'on_hold'
  | 'completed'
  | 'archived'

// Convert a Prisma project into the API shape expected by the frontend
const formatProject = (project: {
  id: string
  workspaceId: string
  name: string
  status: string
  createdAt: Date
  updatedAt: Date
  members: { workspaceMemberId: string }[]
}) => {
  return {
    id: project.id,
    workspaceId: project.workspaceId,
    name: project.name,
    status: project.status,
    memberIds: project.members.map(
      (member) => member.workspaceMemberId
    ),
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  }
}

// Find projects belonging to a workspace
export const findProjectsByWorkspaceID = async (
  workspaceId: string
) => {
  const projects = await prisma.project.findMany({
    where: { workspaceId },
    include: {
      members: {
        select: {
          workspaceMemberId: true,
        },
      },
    },
  })

  return projects.map(formatProject)
}

// Create a project inside a workspace
export const createProject = async ({
  workspaceId,
  name,
  status,
  memberIds,
}: {
  workspaceId: string
  name: string
  status: ProjectStatus
  memberIds: string[]
}) => {
  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
  })

  if (!workspace) {
    return undefined
  }

  const members = await prisma.workspaceMember.findMany({
    where: {
      id: { in: memberIds },
      workspaceId,
    },
    select: { id: true },
  })

  if (members.length !== new Set(memberIds).size) {
    return undefined
  }

  const project = await prisma.project.create({
    data: {
      workspaceId,
      name,
      status,
      members: {
        create: memberIds.map((workspaceMemberId) => ({
          workspaceMember: {
            connect: { id: workspaceMemberId },
          },
        })),
      },
    },
    include: {
      members: {
        select: {
          workspaceMemberId: true,
        },
      },
    },
  })

  return formatProject(project)
}

// Find one project by ID
export const findProjectByID = async (projectId: string) => {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      members: {
        select: {
          workspaceMemberId: true,
        },
      },
    },
  })

  return project ? formatProject(project) : undefined
}

// Update a project
export const updateProjectByID = async (
  projectId: string,
  updates: {
    name?: string
    status?: ProjectStatus
    memberIds?: string[]
  }
) => {
  const existingProject = await prisma.project.findUnique({
    where: { id: projectId },
  })

  if (!existingProject) {
    return undefined
  }

  if (updates.memberIds !== undefined) {
    const members = await prisma.workspaceMember.findMany({
      where: {
        id: { in: updates.memberIds },
        workspaceId: existingProject.workspaceId,
      },
      select: { id: true },
    })

    if (members.length !== new Set(updates.memberIds).size) {
      return undefined
    }
  }

  const project = await prisma.project.update({
    where: { id: projectId },
    data: {
      ...(updates.name !== undefined && { name: updates.name }),
      ...(updates.status !== undefined && { status: updates.status }),
      ...(updates.memberIds !== undefined && {
        members: {
          deleteMany: {},
          create: updates.memberIds.map((workspaceMemberId) => ({
            workspaceMember: {
              connect: { id: workspaceMemberId },
            },
          })),
        },
      }),
    },
    include: {
      members: {
        select: {
          workspaceMemberId: true,
        },
      },
    },
  })

  return formatProject(project)
}

// Delete a project
export const deleteProjectByID = async (projectId: string) => {
  const existingProject = await prisma.project.findUnique({
    where: { id: projectId },
  })

  if (!existingProject) {
    return undefined
  }

  const project = await prisma.project.delete({
    where: { id: projectId },
    include: {
      members: {
        select: {
          workspaceMemberId: true,
        },
      },
    },
  })

  return formatProject(project)
}
