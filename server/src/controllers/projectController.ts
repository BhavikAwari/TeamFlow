
import type { RequestHandler } from 'express'

import {
  findProjectsByWorkspaceID,
  createProject,
  findProjectByID,
  updateProjectByID,
  deleteProjectByID,
} from '../data/projectData.js'

import {
  findWorkspaceByID,
} from '../data/workspaceData.js'


export const list: RequestHandler = async (req, res, next) => {
  try {
    const workspaceId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    if (!workspaceId) {
      return void res.status(400).json({ message: 'Missing workspace id' })
    }

    const workspace = await findWorkspaceByID(workspaceId)

    if (!workspace) {
      return void res.status(404).json({ message: 'Workspace not Found' })
    }

    const projects = await findProjectsByWorkspaceID(workspaceId)

    res.json({
      data: projects,
      meta: {
        page: 1,
        pageSize: projects.length,
        total: projects.length,
        totalPages: projects.length > 0 ? 1 : 0,
      },
    })
  } catch (error) {
    next(error)
  }
}

export const create: RequestHandler = async (req, res, next) => {
  try {
    const workspaceId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    if (!workspaceId) {
      return void res.status(400).json({
        message: 'Missing workspace id',
      })
    }

    const {
      name,
      description,
      status,
      startDate,
      deadline,
      memberIds,
    } = req.body

    if (typeof name !== 'string' || name.trim() === '') {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { name: 'Required' },
      })
    }

    const allowedStatuses = [
      'planning',
      'active',
      'on_hold',
      'completed',
      'archived',
    ]

    if (!allowedStatuses.includes(status)) {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { status: 'Invalid status' },
      })
    }

    if (
      memberIds !== undefined &&
      (!Array.isArray(memberIds) ||
        !memberIds.every((id: unknown) => typeof id === 'string'))
    ) {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { memberIds: 'Must be an array of member IDs' },
      })
    }

    const project = await createProject({
      workspaceId,
      name: name.trim(),
      description,
      status,
      startDate,
      deadline,
      memberIds: memberIds ?? [],
    })

    if (!project) {
      return void res.status(404).json({
        message: 'Workspace not found',
      })
    }

    res.status(201).json(project)
  } catch (error) {
    next(error)
  }
}

// Retrieving One project
export const getOne: RequestHandler = async (req, res, next) => {
  try {
    const projectId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    if (!projectId) {
      return void res.status(400).json({
        message: 'Missing project id',
      })
    }

    const project = await findProjectByID(projectId)

    if (!project) {
      return void res.status(404).json({
        message: 'Project not found',
      })
    }

    res.json(project)
  } catch (error) {
    next(error)
  }
}

//Updating the project
export const update: RequestHandler = async (req, res, next) => {
  try {
    const projectId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    if (!projectId) {
      return void res.status(400).json({
        message: 'Missing project id',
      })
    }

    const {
      name,
      description,
      status,
      startDate,
      deadline,
      memberIds,
    } = req.body

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return void res.status(422).json({
        message: 'Validation failed',
      })
    }

    if (Object.keys(req.body).length === 0) {
      return void res.status(422).json({
        message: 'No fields provided for update',
      })
    }

    if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { name: 'Must be a non-empty string' },
      })
    }

    if (description !== undefined && typeof description !== 'string') {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { description: 'Must be a string' },
      })
    }

    const allowedStatuses = [
      'planning',
      'active',
      'on_hold',
      'completed',
      'archived',
    ] as const

    if (
      status !== undefined &&
      (typeof status !== 'string' ||
        !allowedStatuses.includes(status as typeof allowedStatuses[number]))
    ) {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { status: 'Invalid status' },
      })
    }

    if (startDate !== undefined && typeof startDate !== 'string') {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { startDate: 'Must be a string' },
      })
    }

    if (deadline !== undefined && typeof deadline !== 'string') {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { deadline: 'Must be a string' },
      })
    }

    if (
      memberIds !== undefined &&
      (!Array.isArray(memberIds) ||
        !memberIds.every((id: unknown) => typeof id === 'string'))
    ) {
      return void res.status(422).json({
        message: 'Validation failed',
        errors: { memberIds: 'Must be an array of member IDs' },
      })
    }

    const updates = {
      ...(name !== undefined && { name: name.trim() }),
      ...(description !== undefined && { description }),
      ...(status !== undefined && {
        status: status as typeof allowedStatuses[number],
      }),
      ...(startDate !== undefined && { startDate }),
      ...(deadline !== undefined && { deadline }),
      ...(memberIds !== undefined && { memberIds }),
    }

    const project = await updateProjectByID(projectId, updates)

    if (!project) {
      return void res.status(404).json({
        message: 'Project not found',
      })
    }

    res.json(project)
  } catch (error) {
    next(error)
  }
}

export const remove: RequestHandler = async (req, res, next) => {
  try {
    const projectId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    if (!projectId) {
      return void res.status(400).json({
        message: 'Missing project id',
      })
    }

    const deletedProject = await deleteProjectByID(projectId)

    if (!deletedProject) {
      return void res.status(404).json({
        message: 'Project not found',
      })
    }

    res.json({
      message: 'Project deleted successfully',
      project: deletedProject,
    })
  } catch (error) {
    next(error)
  }
}