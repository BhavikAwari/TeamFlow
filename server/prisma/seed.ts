
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'alex@example.com' },
    update: {},
    create: {
      name: 'Alex Morgan',
      email: 'alex@example.com',
      passwordHash: 'temporary-seed-password-hash',
    },
  })

  const workspace = await prisma.workspace.upsert({
    where: { slug: 'team-flow' },
    update: {},
    create: {
      name: 'TeamFlow',
      slug: 'team-flow',
    },
  })

  await prisma.workspaceMember.upsert({
    where: {
      workspaceId_userId: {
        workspaceId: workspace.id,
        userId: user.id,
      },
    },
    update: {},
    create: {
      workspaceId: workspace.id,
      userId: user.id,
      role: 'owner',
      status: 'active',
      joinedAt: new Date(),
    },
  })

  console.log('Database seeded successfully')
}

main()
  .catch((error) => {
    console.error('Seed failed:', error)
    throw error
  })
  .finally(async () => {
    await prisma.$disconnect()
  })