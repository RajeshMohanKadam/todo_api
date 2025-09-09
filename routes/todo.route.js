import express from 'express'
import {
  getTodos,
  getToDoById,
  createTodo,
  updateToDo,
  deleteTodo,
} from '../controllers/todo.controller.js'
const router = express.Router()

router.get('/', getTodos)
router.get('/:id', getToDoById)
router.post('/', createTodo)
router.put('/:id', updateToDo)
router.delete('/:id', deleteTodo)

export default router
