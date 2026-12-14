import type { Request, Response } from 'express'
import {
    findCurrentUser,
    updateCurrentUser
} from '../data/userData.js'

export const getMe = async (_req: Request, res: Response) => {
  const user = await findCurrentUser()

  return res.status(200).json(user)
}

export const update = async (req: Request, res: Response) => {
  const updates = req.body

  if (
    updates.name !== undefined &&
    (typeof updates.name !== 'string' || updates.name.trim() === '')
  ) {
    return res.status(422).json({
      message: 'Invalid name',
    })
  }

  const user = await updateCurrentUser(updates)

  return res.status(200).json(user)
}