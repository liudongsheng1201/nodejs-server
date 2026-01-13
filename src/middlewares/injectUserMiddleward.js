const usersDao = require('@/dataAccessObject/daos/userDao')
const { ParameterError, UnauthorizedError } = require('@/utils/ServiceError')
const { filterProps } = require('@/utils/tools')

const { analysisToken } = require('./tokenMid')

/**
 * 经过token
 *  1.请求头中有req.user，说明是后台请求，且验证成功
 *  2.请求头中没有req.user，说明路由配置auth:false,不需要验证的接口
 *  3.请求头中有authorization，说明是后台请求
 *  4.请求头中有blogName,说明是客户端请求
 *  5.如果没有authorization也没有blogName，说明是请求的静态资源，不需要处理
 */
const hasAuthorization = (req, res, next) => {
  const { authorization } = req.headers
  if (authorization) {
    // 有可能过期的token
    try {
      req.user = analysisToken(authorization)
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new UnauthorizedError('登录已过期！')
      }
    }
  }
}
const hasBlogname = async (req, res, next) => {
  const { blogname } = req.headers
  if (blogname) {
    const user = await usersDao.exist({ account: blogname })
    if (user && user.dataValues) {
      req.user = filterProps(user.dataValues, 'password')
    } else {
      throw new ParameterError('客户端缺少必要参数！')
    }
    return user
  }
  return Promise.resolve()
}

module.exports = async (req, res, next) => {
  !req.user && hasAuthorization(req, res, next)
  !req.user && (await hasBlogname(req, res, next))
  next()
}
