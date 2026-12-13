import { Router } from 'express'
import {
    list,
    create,
    update,
    remove
} from '../controllers/commentController.js'

const router = Router()

router.get('/tasks/:id/comments', list)
router.post('/tasks/:id/comments', create)
router.patch('/comments/:commentId', update)
router.delete('/comments/:commentId', remove)

export default router