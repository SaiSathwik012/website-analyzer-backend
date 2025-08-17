import express from 'express'
import { analyze, list, getOne, updateOne, deleteOne } from '../controllers/websitesController.js'
import { validateUrl } from '../middleware/validateUrl.js'
const router = express.Router()
router.post('/analyze', validateUrl, analyze)
router.get('/', list)
router.get('/:id', getOne)
router.put('/:id', updateOne)
router.delete('/:id', deleteOne)
export default router
