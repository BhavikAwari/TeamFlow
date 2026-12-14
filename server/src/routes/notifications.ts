import { Router } from 'express'
import {
    list,
    update,
} from '../controllers/notificationController.js'

const router = Router()

router.get('/notifications', list)
router.patch('/notifications/:id', update)

export default router