import { Router } from 'express'
import { getDashboard } from '../controllers/dashboardController.js'

const router = Router()

router.get('/workspaces/:id/dashboard', getDashboard)

export default router