import sequelize from '../database/db.js'
import Todo from '../models/todo.model.js'
import { AppError } from '../middlewares/errorHandler.js'
class ToDoService {
  async create(data) {
    if (!data.title) throw new AppError('Title is required', 400)
    return await Todo.create(data)
  }

  async findAll() {
    return await Todo.findAll()
  }

  async findById(id) {
    const todo = await Todo.findByPk(id)
    if (!todo) throw new AppError('Todo not found', 404)
    return todo
  }

  async update(id, data) {
    const todo = await Todo.findByPk(id)
    if (!todo) throw new AppError('Todo not found', 404)
    return await todo.update(data)
  }

  async delete(id) {
    const todo = await Todo.findByPk(id)
    if (!todo) throw new AppError('Todo not found', 404)
    return await todo.destroy()
  }
}

export default new ToDoService()
