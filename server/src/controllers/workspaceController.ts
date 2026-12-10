
import type { RequestHandler } from "express"

import {
    listWorkspaces,
    findWorkspaceByID,
    insert,
    updateWorkspaceByID,
} from "../data/workspaceData.js"

import {
    createMemberInvitation,
    findMembersByWorkspaceID,
    updateWorkspaceMember,
    deleteWorkspaceMember,
} from "../data/memberData.js"


export const lists: RequestHandler = async (_req, res, next) => {
    try {
        const data = await listWorkspaces()

        res.json({
            data,
            meta: {
                page: 1,
                pageSize: data.length,
                total: data.length,
                totalPages: 1
            }
        })
    } catch (error) {
        next(error)
    }
}

export const getOne: RequestHandler = async (req, res, next) => {
    try {
        const id = Array.isArray(req.params['id'])
            ? req.params['id'][0]
            : req.params['id']

        if (!id) {
            return void res.status(400).json({ message: 'Missing ID' })
        }

        const item = await findWorkspaceByID(id)

        if (!item) {
            return void res.status(404).json({ message: 'Not Found' })
        }

        res.json(item)
    } catch (error) {
        next(error)
    }
}


export const create: RequestHandler = async (req, res, next) => {
    try {
        const { name } = req.body

        if (typeof name !== 'string' || name.trim() === '') {
            return void res.status(422).json({
                message: 'Validation Error',
                error: { name: 'Required' }
            })
        }

        res.status(201).json(await insert({ name }))
    } catch (error) {
        next(error)
    }
}


export const update: RequestHandler = async (req, res, next) => {
    try {
        const id = Array.isArray(req.params['id'])
            ? req.params['id'][0]
            : req.params['id']

        if (!id) {
            return void res.status(400).json({ message: 'Missing ID' })
        }

        const { name } = req.body

        if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
            return void res.status(422).json({
                message: 'Validation failed',
                errors: { name: 'Must be a non-empty string' },
            })
        }

        const workspace = await updateWorkspaceByID(id, { name })

        if (!workspace) {
            return void res.status(404).json({ message: 'Not Found' })
        }
        res.json(workspace)
    } catch (error) {
        next(error)
    }
}

export const getMembers: RequestHandler = async (req, res, next) => {
    try {
        const id = Array.isArray(req.params['id'])
            ? req.params['id'][0]
            : req.params['id']

        if (!id) {
            return void res.status(400).json({ message: 'Missing id' })
        }

        const search =
            typeof req.query['search'] === 'string'
                ? req.query['search'].trim()
                : undefined

        const members = await findMembersByWorkspaceID(id, search)

        res.json({
            data: members,
            meta: {
                page: 1,
                pageSize: members.length,
                total: members.length,
                totalPages: members.length > 0 ? 1 : 0,
            },
        })
    } catch (error) {
        next(error)
    }
}

export const inviteMember: RequestHandler = async (req, res, next) => {
    try {
        const id = Array.isArray(req.params['id'])
            ? req.params['id'][0]
            : req.params['id']

        if (!id) {
            return void res.status(400).json({ message: 'Missing Workspaceid Id' })
        }

        const { email, role } = req.body

        const allowedRoles = ['owner', 'admin', 'member', 'viewer'] as const
        type WorkspaceRole = typeof allowedRoles[number]

        if (typeof email !== 'string' || email.trim() === '' || !email.includes('@')) {
            return void res.status(422).json({
                message: 'Validation Failed',
                error: { email: 'A Valid Emali is required' },
            })
        }

        if (typeof role !== 'string' || !allowedRoles.includes(role as typeof allowedRoles[number])) {
            return void res.status(422).json({
                message: 'Validation Failed',
                error: { role: 'Invalid Role' },
            })
        }

        const invitation = await createMemberInvitation({
            workspaceId: id,
            email: email.trim().toLowerCase(),
            role: role as WorkspaceRole,
        })

        if (!invitation) {
            return void res.status(404).json({ message: 'Workspace not found' })
        }

        res.status(201).json(invitation)
    } catch (error) {
        next(error)
    }
}

export const updateMember: RequestHandler = async (req, res, next) => {
    try {
        const workspaceId = Array.isArray(req.params['id'])
            ? req.params['id'][0]
            : req.params['id']

        const memberId = Array.isArray(req.params['memberId'])
            ? req.params['memberId'][0]
            : req.params['memberId']

        if (!workspaceId || !memberId) {
            return void res.status(400).json({ message: 'Missing workspace or member id' })
        }

        const { role, status } = req.body

        const allowedRoles = ['owner', 'admin', 'member', 'viewer']
        const allowedStatuses = ['active', 'invited', 'suspended']

        if (role !== undefined && !allowedRoles.includes(role)) {
            return void res.status(422).json({
                message: 'Validation failed',
                errors: { role: 'Invalid role' },
            })
        }

        if (status !== undefined && !allowedStatuses.includes(status)) {
            return void res.status(422).json({
                message: 'Validation failed',
                errors: { status: 'Invalid status' },
            })
        }

        const member = await updateWorkspaceMember(workspaceId, memberId, {
            role,
            status,
        })

        if (!member) {
            return void res.status(404).json({ message: 'Member not found' })
        }

        res.json(member)

    } catch (error) {
        next(error)
    }
}

export const deleteMember: RequestHandler = async (req, res, next) => {
  try {
    const workspaceId = Array.isArray(req.params['id'])
      ? req.params['id'][0]
      : req.params['id']

    const memberId = Array.isArray(req.params['memberId'])
      ? req.params['memberId'][0]
      : req.params['memberId']

    if (!workspaceId || !memberId) {
      return void res.status(400).json({
        message: 'Missing workspace or member id',
      })
    }

    const deletedMember = await deleteWorkspaceMember(
      workspaceId,
      memberId
    )

    if (!deletedMember) {
      return void res.status(404).json({
        message: 'Member not found',
      })
    }

    res.json({
      message: 'Member removed successfully',
      data: deletedMember,
    })
  } catch (error) {
    next(error)
  }
}