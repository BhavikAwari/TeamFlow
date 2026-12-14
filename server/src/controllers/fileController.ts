import type { Request, Response } from 'express'
import {
    findFilesByProjectID,
    createFile,
    deleteFileByID
} from '../data/fileData.js'

import {
    findProjectByID
} from '../data/projectData.js'

export const list = async (req: Request, res: Response) => {
    const projectId = req.params['id']

    if (typeof projectId !== 'string') {
        return res.status(400).json({
            message: 'Invalid project ID',
        })
    }

    const project = await findProjectByID(projectId)

    if (!project) {
        return res.status(404).json({
            message: 'Project not found',
        })
    }

    const files = await findFilesByProjectID(projectId)

    return res.status(200).json({
        data: files,
    })
}

export const create = async (req: Request, res: Response) => {
    const projectId = req.params['id']

    if (typeof projectId !== 'string') {
        return res.status(400).json({
            message: 'Invalid project ID',
        })
    }

    const project = await findProjectByID(projectId)

    if (!project) {
        return res.status(404).json({
            message: 'Project not found',
        })
    }

    const { filename, mimeType, sizeBytes, taskId } = req.body

    if (
        typeof filename !== 'string' ||
        filename.trim() === '' ||
        typeof mimeType !== 'string' ||
        mimeType.trim() === '' ||
        typeof sizeBytes !== 'number' ||
        sizeBytes <= 0
    ) {
        return res.status(422).json({
            message: 'Invalid file details',
        })
    }

    const newFile = await createFile(
        projectId,
        filename,
        mimeType,
        sizeBytes,
        taskId
    )

    return res.status(201).json(newFile)
}

export const remove = async (req: Request, res: Response) => {
    const fileId = req.params['fileId']

    if (typeof fileId !== 'string') {
        return res.status(400).json({
            message: 'Invalid file ID',
        })
    }

    const deletedFile = await deleteFileByID(fileId)

    if (!deletedFile) {
        return res.status(404).json({
            message: 'File not found',
        })
    }

    return res.status(204).send()
}