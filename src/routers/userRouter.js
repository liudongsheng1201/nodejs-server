const userServices = require('@/services/userService')

const routes = [
  // 登录
  {
    path: '/login',
    method: 'post',
    handleMid: userServices.login,
    auth: false,
  },
  // 恢复登录
  {
    path: '/whoAmI',
    method: 'get',
    handleMid: userServices.whoAmI,
    auth: false,
  },
  // 增
  {
    path: '/',
    method: 'post',
    handleMid: userServices.createUser,
  },
  // 设置用户状态
  {
    path: '/:id',
    method: 'patch',
    handleMid: userServices.setUserStatus,
  },
  // 改
  {
    path: '/:id',
    method: 'put',
    handleMid: userServices.updateUser,
  },
  // 查列表
  {
    path: '/',
    method: 'get',
    handleMid: userServices.userList,
  },
  // 查
  {
    path: '/:id',
    method: 'get',
    handleMid: userServices.readUser,
  },
]

module.exports = routes
