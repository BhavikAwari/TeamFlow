
import { findWorkspaceByID } from './workspaceData.js'

type WorkspaceMember = {
  id: string
  workspaceId: string
  user: {
    id: string
    name: string
    email: string
    avatarUrl?: string
    jobTitle?: string
    timezone?: string
    createdAt: string
  }
  role: 'owner' | 'admin' | 'member' | 'viewer'
  status: 'active' | 'invited' | 'suspended'
  joinedAt?: string
}

const members: WorkspaceMember[] = [
  {
    id: 'm1',
    workspaceId: 'w1',
    user: {
      id: 'u1',
      name: 'Alex Morgan',
      email: 'alex@example.com',
      jobTitle: 'Project Manager',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    role: 'owner',
    status: 'active',
    joinedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'm2',
    workspaceId: 'w1',
    user: {
      id: 'u2',
      name: 'Sarah Lee',
      email: 'sarah@example.com',
      jobTitle: 'Designer',
      createdAt: '2026-01-02T00:00:00.000Z',
    },
    role: 'member',
    status: 'active',
    joinedAt: '2026-01-02T00:00:00.000Z',
  },
]

// Find members by workspace ID, with optional search
export const findMembersByWorkspaceID = async (
  workspaceId: string,
  search?: string
) => {
  return members.filter((member) => {
    const belongsToWorkspace = member.workspaceId === workspaceId

    const matchesSearch =
      !search ||
      member.user.name.toLowerCase().includes(search.toLowerCase()) ||
      member.user.email.toLowerCase().includes(search.toLowerCase())

    return belongsToWorkspace && matchesSearch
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
  const member = members.find(
    (member) =>
      member.workspaceId === workspaceId &&
      member.id === memberId
  )

  if (!member) {
    return undefined
  }

  if (updates.role !== undefined) {
    member.role = updates.role
  }

  if (updates.status !== undefined) {
    member.status = updates.status
  }

  return member
}

// Delete a workspace member
export const deleteWorkspaceMember = async (
  workspaceId: string,
  memberId: string
) => {
  const memberIndex = members.findIndex(
    (member) =>
      member.workspaceId === workspaceId &&
      member.id === memberId
  )

  if (memberIndex === -1) {
    return undefined
  }

  const [deletedMember] = members.splice(memberIndex, 1)

  return deletedMember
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
  const workspace = await findWorkspaceByID(workspaceId)

  if (!workspace) {
    return undefined
  }

  const now = new Date().toISOString()
  const id = Date.now().toString()

  const invitation: WorkspaceMember = {
    id: `m${id}`,
    workspaceId,
    user: {
      id: `u${id}`,
      name: email,
      email,
      createdAt: now,
    },
    role,
    status: 'invited',
  }

  members.push(invitation)

  return invitation
}
