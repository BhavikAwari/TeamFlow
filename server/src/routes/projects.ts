import {Router} from 'express'
import {
    list,
    create,
    getOne,
    update,
    remove
} from '../controllers/projectController.js'

const router = Router()

router.get('/workspaces/:id/projects', list)
router.post('/workspaces/:id/projects', create)
router.get('/projects/:id', getOne)
router.patch('/projects/:id', update)
router.delete('/projects/:id/', remove)

export default router