// import { Sequelize } from 'sequelize'

// export const sequelize = new Sequelize('todo', 'root', 'root', {
//   host: 'localhost',
//   dialect: 'mysql',
// })

import { Sequelize } from 'sequelize'

const sequelize = new Sequelize('MyTodo', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql',
})

export default sequelize
