import { Router } from 'express'

import {
    list,
    create,
    update,
    remove
} from '../controllers/taskController.js'

const router = Router()

router.get('/projects/:id/tasks', list)
router.post('/projects/:id/tasks', create)
router.patch('/tasks/:id', update)
router.delete('/tasks/:id', remove)

export default router