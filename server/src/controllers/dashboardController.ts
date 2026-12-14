import type { Request, Response } from 'express'
import { findDashboardData } from '../data/dashboardData.js'
import { findWorkspaceByID } from '../data/workspaceData.js'

export const getDashboard = async (req: Request, res: Response) => {
  const workspaceId = req.params['id']

  if (typeof workspaceId !== 'string') {
    return res.status(400).json({
      message: 'Invalid workspace ID',
    })
  }

  const workspace = await findWorkspaceByID(workspaceId)

  if (!workspace) {
    return res.status(404).json({
      message: 'Workspace not found',
    })
  }

  const dashboard = await findDashboardData(workspaceId)

  return res.status(200).json(dashboard)
}