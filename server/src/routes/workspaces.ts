import { Router } from "express"
import {
    getOne,
    create,
    update,
    getMembers,
    inviteMember,
    updateMember,
    deleteMember,
    lists
} from "../controllers/workspaceController.js"

const router = Router()

router.get('/workspaces', lists)
router.get('/workspaces/:id', getOne)
router.post('/workspaces', create)
router.patch('/workspaces/:id', update)

router.get('/workspaces/:id/members', getMembers)

router.post('/workspaces/:id/members/invitations',inviteMember)

router.patch('/workspaces/:id/members/:memberId',updateMember)

router.delete('/workspaces/:id/members/:memberId',deleteMember)



export default router