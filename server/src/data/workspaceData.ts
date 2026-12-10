
const workspaces = [
  {
    id: 'w1',
    name: 'TeamFlow',
    slug: 'team-flow',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
]

// Get all workspaces
export const listWorkspaces = async () => {
  return workspaces
}

// Find a workspace by ID
export const findWorkspaceByID = async (id: string) => {
  return workspaces.find((workspace) => workspace.id === id)
}

// Insert a new workspace
export const insert = async ({ name }: { name: string }) => {
  const now = new Date().toISOString()

  const workspace = {
    id: `w${Date.now()}`,
    name,
    slug: name.toLowerCase().trim().replace(/\s+/g, '-'),
    createdAt: now,
    updatedAt: now,
  }

  workspaces.push(workspace)

  return workspace
}

// Update a workspace by ID
export const updateWorkspaceByID = async (
  id: string,
  updates: { name?: string }
) => {
  const workspace = workspaces.find((workspace) => workspace.id === id)

  if (!workspace) {
    return undefined
  }

  if (updates.name !== undefined) {
    workspace.name = updates.name
    workspace.slug = updates.name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
  }

  workspace.updatedAt = new Date().toISOString()

  return workspace
}
