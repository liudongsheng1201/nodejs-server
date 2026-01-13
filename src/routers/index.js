const express = require('express')

const routingTable = {
  // 测试服务
  '/api/test': require('./test'),
  // 获取文件
  '/res/files': require('./responseFilesRouter'),
  // 文件上传
  '/api/upload': require('./uploadRouter'),
  // 用户管理 - 登录
  '/api/users': require('./userRouter'),
}

/**
 * 统一添加路由配置默认参数
 * @param {Boolean} auth default:true 是否需要token鉴权
 */
const defaultRoute = {
  auth: true,
}

const handleDefaultAttrs = (routes) => {
  const router = express.Router()
  const result = routes.map((r) => {
    r = { ...defaultRoute, ...r }
    router[r.method](r.path, ...r.handleMid)
    return r
  })
  result.router = router
  return result
}

for (const key in routingTable) {
  routingTable[key] = handleDefaultAttrs(routingTable[key])
}

module.exports = routingTable
