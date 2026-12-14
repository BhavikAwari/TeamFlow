type File = {
  id: string
  projectId: string
  taskId?: string
  filename: string
  mimeType: string
  sizeBytes: number
  uploadedBy: {
    id: string
    name: string
    email: string
    createdAt: string
  }
  uploadedAt: string
  downloadUrl?: string
}

const files: File[] = [
  {
    id: 'f1',
    projectId: 'p1',
    filename: 'homepage-design.pdf',
    mimeType: 'application/pdf',
    sizeBytes: 204800,
    uploadedBy: {
      id: 'm1',
      name: 'Alex Morgan',
      email: 'alex@example.com',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    uploadedAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'f2',
    projectId: 'p1',
    taskId: 't1',
    filename: 'homepage-wireframe.png',
    mimeType: 'image/png',
    sizeBytes: 102400,
    uploadedBy: {
      id: 'm2',
      name: 'Sarah Lee',
      email: 'sarah@example.com',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    uploadedAt: '2026-12-11T11:00:00.000Z',
  },
]

export const findFilesByProjectID = async (projectId: string) => {
  return files.filter((file) => file.projectId === projectId)
}

export const createFile = async (
  projectId: string,
  filename: string,
  mimeType: string,
  sizeBytes: number,
  taskId?: string
) => {
  const newFile: File = {
    id: `f${Date.now()}`,
    projectId,
    filename,
    mimeType,
    sizeBytes,
    ...(taskId && { taskId }),
    uploadedBy: {
      id: 'm1',
      name: 'Alex Morgan',
      email: 'alex@example.com',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    uploadedAt: new Date().toISOString(),
  }

  files.push(newFile)

  return newFile
}

export const deleteFileByID = async (fileId: string) => {
  const fileIndex = files.findIndex((file) => file.id === fileId)

  if (fileIndex === -1) {
    return undefined
  }

  const deletedFile = files.splice(fileIndex, 1)

  return deletedFile[0]
}