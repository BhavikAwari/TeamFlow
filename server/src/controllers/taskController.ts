
import type { RequestHandler } from 'express'
import {
  findTasksByProjectID,
  createTask,
  updateTaskByID,
  deleteTaskByID
} from '../data/taskData.js'

import {
  findProjectByID
} from '../data/projectData.js'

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

export const create: RequestHandler = async (req, res, next) => {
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

    const {
      title,
      description,
      status,
      priority,
      assigneeId,
      reporterId,
      dueDate,
      position,
    } = req.body

    if (typeof title !== 'string' || !title.trim()) {
      return void res.status(422).json({
        message: 'Task title is required',
      })
    }

    const validStatuses = ['todo', 'in_progress', 'in_review', 'completed']
    const validPriorities = ['low', 'medium', 'high', 'urgent']

    if (!validStatuses.includes(status)) {
      return void res.status(422).json({
        message: 'Invalid task status',
      })
    }

    if (!validPriorities.includes(priority)) {
      return void res.status(422).json({
        message: 'Invalid task priority',
      })
    }

    const task = await createTask({
      projectId,
      title: title.trim(),
      description,
      status,
      priority,
      assigneeId,
      reporterId,
      dueDate,
      position,
    })

    res.status(201).json(task)
  } catch (error) {
    next(error)
  }
}

export const update: RequestHandler = async (req, res, next) => {
  try {
    const taskId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    if (!taskId) {
      return void res.status(400).json({
        message: 'Missing task ID',
      })
    }

    const {
      title,
      description,
      status,
      priority,
      assigneeId,
      reporterId,
      dueDate,
      position,
    } = req.body

    const updates = {
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(status !== undefined && { status }),
      ...(priority !== undefined && { priority }),
      ...(assigneeId !== undefined && { assigneeId }),
      ...(reporterId !== undefined && { reporterId }),
      ...(dueDate !== undefined && { dueDate }),
      ...(position !== undefined && { position }),
    }

    if (Object.keys(updates).length === 0) {
      return void res.status(422).json({
        message: 'At least one field is required to update',
      })
    }

    if ('title' in updates && (
      typeof updates.title !== 'string' || !updates.title.trim()
    )) {
      return void res.status(422).json({
        message: 'Task title must be a non-empty string',
      })
    }

    const validStatuses = ['todo', 'in_progress', 'in_review', 'completed']
    const validPriorities = ['low', 'medium', 'high', 'urgent']

    if (
      'status' in updates &&
      !validStatuses.includes(updates.status)
    ) {
      return void res.status(422).json({
        message: 'Invalid task status',
      })
    }

    if (
      'priority' in updates &&
      !validPriorities.includes(updates.priority)
    ) {
      return void res.status(422).json({
        message: 'Invalid task priority',
      })
    }

    const updatedTask = await updateTaskByID(taskId, {
      ...updates,
      ...(typeof updates.title === 'string' && {
        title: updates.title.trim(),
      }),
    })

    if (!updatedTask) {
      return void res.status(404).json({
        message: 'Task not found',
      })
    }

    res.json(updatedTask)
  } catch (error) {
    next(error)
  }
}

export const remove: RequestHandler = async (req, res, next) => {
  try {
    const taskId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    if (!taskId) {
      return void res.status(400).json({
        message: 'Missing task ID',
      })
    }

    const deletedTask = await deleteTaskByID(taskId)

    if (!deletedTask) {
      return void res.status(404).json({
        message: 'Task not found',
      })
    }

    res.status(204).send()
  } catch (error) {
    next(error)
  }
}