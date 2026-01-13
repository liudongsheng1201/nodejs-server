const { Sequelize } = require('sequelize')

const sequelize = new Sequelize({
  database: process.env.DB_DATABASE,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  dialect: process.env.DB_DIALECT,
  define: {
    paranoid: true,
  },
  logging: false,
})

;(async () => {
  try {
    await sequelize.authenticate()
    console.info('🟢 Connection has been established successfully.')
  } catch (error) {
    console.error('🔴 Unable to connect to the database:', error)
  }
})()

module.exports = sequelize
