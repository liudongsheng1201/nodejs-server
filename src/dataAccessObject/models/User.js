const { DataTypes } = require('sequelize')

const sequelize = require('../dbConnect')

const User = sequelize.define('user', {
  name: {
    type: DataTypes.STRING,
  },
  account: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.VIRTUAL,
    get() {
      return this.get('deletedAt') === null
    },
  },
})

module.exports = User
