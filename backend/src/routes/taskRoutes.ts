import express from 'express'
import { createTask, deleteTask, getTaskById, getTasks,  updateTask } from '../controllers/taskController'

const router = express.Router()

router.post('/tasks', createTask);
router.get('/tasks', getTasks)
router.get('/tasks/:id', getTaskById)
router.delete('/tasks/:id', deleteTask)
router.put('/tasks/:id', updateTask)

export default router