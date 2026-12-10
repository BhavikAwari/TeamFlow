import { Router } from 'express'

import {
    list
} from '../controllers/taskController.js'

const router = Router()

router.get('/projects/:id/tasks', list)

export default router