
import type { RequestHandler } from 'express'
import { findTasksByProjectID } from '../data/taskData.js'
import { findProjectByID } from '../data/projectData.js'

export const list: RequestHandler = async (req, res, next) => {
  try {
    const projectId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    if (!projectId) {
      return void res.status(400).json({
        message: 'Missing project ID',
      })
    }

    const project = await findProjectByID(projectId)

    if (!project) {
      return void res.status(404).json({
        message: 'Project not found',
      })
    }

    const data = await findTasksByProjectID(projectId)

    res.json({
      data,
      meta: {
        page: 1,
        pageSize: data.length,
        total: data.length,
        totalPages: data.length > 0 ? 1 : 0,
      },
    })
  } catch (error) {
    next(error)
  }
}
