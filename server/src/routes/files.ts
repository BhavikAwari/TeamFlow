import {Router} from 'express'
import {
    list,
    create,
    remove
} from '../controllers/fileController.js'

const router = Router()

router.get('/projects/:id/files', list)
router.post('/projects/:id/files', create)
router.delete('/files/:fileId', remove)

export default router