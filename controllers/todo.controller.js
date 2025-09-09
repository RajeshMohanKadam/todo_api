import todoService from '../services/todo.service.js'

export const createTodo = async (req, res, next) => {
  try {
    const todo = await todoService.create(req.body)
    res.status(201).json(todo)
  } catch (err) {
    next(err)
  }
}

export const getTodos = async (req, res, next) => {
  try {
    const todos = await todoService.findAll()
    res.status(200).json(todos)
  } catch (err) {
    next(err)
  }
}

export const getToDoById = async (req, res, next) => {
  try {
    const todo = await todoService.findById(req.params.id)
    res.status(200).json(todo)
  } catch (err) {
    next(err)
  }
}

export const updateToDo = async (req, res, next) => {
  try {
    const todo = await todoService.update(req.params.id, req.body)
    res.status(200).json(todo)
  } catch (err) {
    next(err)
  }
}

export const deleteTodo = async (req, res, next) => {
  try {
    const todo = await todoService.delete(req.params.id)
    res.status(200).json(todo)
  } catch (err) {
    next(err)
  }
}

export default { createTodo, getTodos, getToDoById, updateToDo, deleteTodo }
