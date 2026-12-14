import type { Request, Response } from "express";
import {
    findNotifications,
    markNotificationAsRead
} from "../data/notificationData.js";

export const list = async(_req:Request, res:Response) => {
    const notifications = await findNotifications()

    return void res.status(200).json({
        data:notifications
    })
}

export const update = async (req: Request, res: Response) => {
  const notificationId = req.params['id']

  if (typeof notificationId !== 'string') {
    return res.status(400).json({
      message: 'Invalid notification ID',
    })
  }

  const notification = await markNotificationAsRead(notificationId)

  if (!notification) {
    return res.status(404).json({
      message: 'Notification not found',
    })
  }

  return res.status(200).json(notification)
}