import type { Request, Response } from 'express'
import {
    findCommentsByTaskID,
    createComment,
    updateCommentByID,
    deleteCommentByID
} from '../data/commentData.js'

import {
    findTaskByID,
} from '../data/taskData.js'

export const list = async (req: Request, res: Response) => {
    const taskId = req.params['id']

    if (typeof taskId !== 'string') {
        return res.status(400).json({
            message: 'Invalid task ID',
        })
    }

    const task = await findTaskByID(taskId)

    if (!task) {
        return res.status(404).json({
            message: 'Task not found',
        })
    }

    const comments = await findCommentsByTaskID(taskId)

    return res.status(200).json({
        data: comments,
    })
}

export const create = async (req: Request, res: Response) => {
    const taskId = req.params['id']

    if (typeof taskId !== 'string') {
        return res.status(400).json({
            message: 'Invalid task ID',
        })
    }

    const task = await findTaskByID(taskId)

    if (!task) {
        return res.status(404).json({
            message: 'Task not found',
        })
    }

    const { body } = req.body

    if (typeof body !== 'string' || body.trim() === '') {
        return res.status(422).json({
            message: 'Comment body is required',
        })
    }

    const comment = await createComment(taskId, body.trim())

    return res.status(201).json(comment)
}

export const update = async (req: Request, res: Response) => {
    const commentId = req.params['commentId']

    if (typeof commentId !== 'string') {
        return res.status(400).json({
            message: 'Invalid comment ID',
        })
    }

    const { body } = req.body

    if (typeof body !== 'string' || body.trim() === '') {
        return res.status(422).json({
            message: 'Comment body is required',
        })
    }

    const comment = await updateCommentByID(commentId, body.trim())

    if (!comment) {
        return res.status(404).json({
            message: 'Comment not found',
        })
    }

    return res.status(200).json(comment)
}

export const remove = async (req: Request, res: Response) => {
    const commentId = req.params['commentId']

    if (typeof commentId !== 'string') {
        return res.status(400).json({
            message: 'Invalid comment ID',
        })
    }

    const comment = await deleteCommentByID(commentId)

    if (!comment) {
        return res.status(404).json({
            message: 'Comment not found',
        })
    }

    return res.status(204).send()
}