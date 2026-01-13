const User = require('../models/User')

/**
 * 是否存在
 * @param {Object} userInfo
 */
exports.exist = async (userInfo) => {
  const where = {
    account: userInfo.account,
  }
  if (userInfo.password) {
    where.password = userInfo.password
  }
  const user = await User.findOne({ where })
  return user
}

/**
 * 新增
 */
exports.createUser = async (userInfo) => {
  return User.create(userInfo)
}

/**
 * 根据id查询详情
 */
exports.readUser = async (id, options) => User.findByPk(id, options)

/**
 * 更新
 * 只能修改昵称和密码
 * @param {*} id
 * @param {*} userInfo
 * @returns
 */
exports.updateUser = async (id, userInfo) => {
  return User.update(userInfo, {
    fields: ['name', 'password'],
    where: {
      id,
    },
  })
}

/**
 * 删除
 */
exports.deleteUser = async (id) => {
  return User.destroy({
    where: {
      id,
    },
  })
}

/**
 * 恢复用户
 * @param {*} id
 * @returns
 */
exports.restoreUser = async (id) => {
  return User.restore({ where: { id } })
}

/**
 * 查用户列表
 */
exports.userList = async (page, pageSize, options) => {
  page = parseInt(page, 10) || 1
  const limit = parseInt(pageSize, 10) || 10
  const offset = (page - 1) * limit
  return User.findAndCountAll({
    limit,
    offset,
    order: [['id', 'DESC']],
    ...options,
  })
}

/**
 * 设置用户状态
 */
exports.setUserStatus = async (id, status) => {
  return status ? this.restoreUser(id) : this.deleteUser(id)
}
