type DashboardData = {
  totalProjects: number
  totalTasks: number
  completedTasks: number
  inProgressTasks: number
  overdueTasks: number
}

const dashboardData: DashboardData = {
  totalProjects: 2,
  totalTasks: 3,
  completedTasks: 0,
  inProgressTasks: 1,
  overdueTasks: 0,
}

export const findDashboardData = async (_workspaceId: string) => {
  return dashboardData
}