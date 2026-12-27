import prisma from '../db.js'
import { randomBytes } from 'node:crypto'

// Find members by workspace ID, with optional search
export const findMembersByWorkspaceID = async (
  workspaceId: string,
  search?: string
) => {
  return prisma.workspaceMember.findMany({
    where: {
      workspaceId,
      ...(search
        ? {
            user: {
              is: {
                OR: [
                  {
                    name: {
                      contains: search,
                      mode: 'insensitive',
                    },
                  },
                  {
                    email: {
                      contains: search,
                      mode: 'insensitive',
                    },
                  },
                ],
              },
            },
          }
        : {}),
    },
    include: {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  },
},
  })
}

// Update a workspace member
export const updateWorkspaceMember = async (
  workspaceId: string,
  memberId: string,
  updates: {
    role?: 'owner' | 'admin' | 'member' | 'viewer'
    status?: 'active' | 'invited' | 'suspended'
  }
) => {
  const member = await prisma.workspaceMember.findFirst({
    where: {
      id: memberId,
      workspaceId,
    },
  })

  if (!member) {
    return undefined
  }

  return prisma.workspaceMember.update({
    where: {
      id: memberId,
    },
    data: updates,
    include: {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  },
},
  })
}

// Delete a workspace member
export const deleteWorkspaceMember = async (
  workspaceId: string,
  memberId: string
) => {
  const member = await prisma.workspaceMember.findFirst({
    where: {
      id: memberId,
      workspaceId,
    },
  })

  if (!member) {
    return undefined
  }

  return prisma.workspaceMember.delete({
    where: {
      id: memberId,
    },
    include: {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  },
},
  })
}

// Create a workspace member invitation
export const createMemberInvitation = async ({
  workspaceId,
  email,
  role,
}: {
  workspaceId: string
  email: string
  role: 'owner' | 'admin' | 'member' | 'viewer'
}) => {
  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
  })

  if (!workspace) {
    return undefined
  }

  const token = randomBytes(32).toString('hex')

  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + 7)

  return prisma.invitation.create({
    data: {
      workspaceId,
      email: email.trim().toLowerCase(),
      role,
      token,
      status: 'pending',
      expiresAt,
    },
  })
}