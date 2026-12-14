import { Router } from 'express'
import {
    getMe,
    update,
} from '../controllers/userController.js'

const router = Router()

router.get('/users/me',getMe)
router.patch('/users/me', update)

export default router