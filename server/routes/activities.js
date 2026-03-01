import express from 'express'
import authMiddleWare from '../middleware/authMiddleware.js'
import { addActivities, getActivities, getActivity, updateActivities, deleteActivities } from '../controllers/activitiesController.js'


const router = express.Router()

router.get('/', authMiddleWare, getActivities)
router.post('/add', authMiddleWare, addActivities)
router.get('/:id', authMiddleWare, getActivity)
router.put('/:id', authMiddleWare, updateActivities)
router.delete('/:id', authMiddleWare, deleteActivities)

export default router