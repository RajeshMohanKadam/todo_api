import express from 'express'
import sequelize from './database/db.js'
import todoRouter from './routes/todo.route.js'
import { errorHandler } from './middlewares/errorHandler.js'
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes

app.use('/api/todos', todoRouter)

// Centralized error handler

app.use(errorHandler)

async function start() {
  try {
    await sequelize.authenticate()
    await sequelize.sync({ alter: true })

    app.listen(3000, () => {
      console.log('Server is running on port 3000')
    })
  } catch (err) {
    console.log(err)
  }
}

start()
