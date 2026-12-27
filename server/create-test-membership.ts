import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.findUnique({
    where: { email: 'testmember@example.com' },
  })

  if (!user) {
    throw new Error('Test Member user not found')
  }

  const membership = await prisma.workspaceMember.upsert({
    where: {
      workspaceId_userId: {
        workspaceId: 'fb5a3a90-3e66-47a0-bd7b-aef8ab8d174f',
        userId: user.id,
      },
    },
    update: {},
    create: {
      workspaceId: 'fb5a3a90-3e66-47a0-bd7b-aef8ab8d174f',
      userId: user.id,
      role: 'member',
      status: 'active',
      joinedAt: new Date(),
    },
  })

  console.log('Test membership created:', membership)
}

main()
  .catch((error) => {
    console.error(error)
    throw error
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
