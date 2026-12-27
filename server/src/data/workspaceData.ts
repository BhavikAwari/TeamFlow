import prisma from '../db.js'

// Get all workspaces
export const listWorkspaces = async () => {
  return prisma.workspace.findMany()
}

// Find a workspace by ID
export const findWorkspaceByID = async (id: string) => {
  return prisma.workspace.findUnique({
    where: { id },
  })
}

// Insert a new workspace
export const insert = async ({ name }: { name: string }) => {
  const slug = name.toLowerCase().trim().replace(/\s+/g, '-')

  return prisma.workspace.create({
    data: {
      name,
      slug,
    },
  })
}

// Update a workspace by ID
export const updateWorkspaceByID = async (
  id: string,
  updates: { name?: string }
) => {
  const existingWorkspace = await prisma.workspace.findUnique({
    where: { id },
  })

  if (!existingWorkspace) {
    return undefined
  }

  const data = {
    ...(updates.name !== undefined
      ? {
        name: updates.name,
        slug: updates.name.toLowerCase().trim().replace(/\s+/g, '-'),
      }
      : {}),
  }

  return prisma.workspace.update({
    where: { id },
    data,
  })
}