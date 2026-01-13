const { expressjwt } = require('express-jwt')
const jwt = require('jsonwebtoken')
const md5 = require('md5')

const { UnauthorizedError } = require('@/utils/ServiceError')

/**
 * 颁发token
 * 默认过期时间为1天,default HS256
 * @param {Object} userInfo 用户信息
 */

exports.grantToken = (userInfo, options = {}) => {
  const token = jwt.sign(userInfo, md5(process.env.JWT_SECRET), {
    expiresIn: 60 * 60 * 24,
    ...options,
  })
  return `Bearer ${token}`
}

/**
 * 解密token
 */
exports.analysisToken = function (token) {
  return jwt.verify(token.split(' ').at(1), md5(process.env.JWT_SECRET))
}

/**
 * 将路径模式转换为正则表达式的函数
 * 这里没有考虑路径是正则的情况
 * @param {*} pattern
 * @returns
 */
const pathToRegex = (pattern) => {
  // 移除开头的斜杠并按斜杠分割
  const parts = pattern.split('/').filter(Boolean)

  // 构建正则表达式字符串
  const regexParts = parts.map((part) => {
    if (part.startsWith(':')) {
      // 动态参数：匹配一个或多个非斜杠字符
      return '([^/]+)'
    } else if (part === '*') {
      // 通配符：匹配任意字符
      return '.*'
    } else {
      // 静态部分：原样匹配
      return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') // 转义正则特殊字符
    }
  })

  // 构建完整的正则表达式
  return new RegExp(`^/${regexParts.join('/')}$`)
}

/**
 * 白名单，不需要token
 * 没有在路由表里面的路径，可以直接写在下面
 */
const whiteList = [{ path: '/', method: 'get' }]
exports.addWhiteList = (path, method) => {
  whiteList.push({ path, method })
}

const handleWhiteList = (req) => {
  const findPath = whiteList.find((item) => {
    const requirementOne = item.method.toUpperCase() === req.method
    const requirementTwo = item.path === req.path
    let requirementThree = false
    // 动态参数
    if (item.path.includes(':')) {
      const reg = pathToRegex(item.path)
      requirementThree = reg.test(req.path)
    }
    return requirementOne && (requirementTwo || requirementThree)
  })
  return !!findPath
}

/**
 * 验证token
 * 白名单路径：跳过JWT验证 → 无 req.user
 * 非白名单路径（无Token）：验证失败 → 返回401错误
 * 非白名单路径（有有效Token）：验证成功 → 有 req.user
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */

exports.tokenMiddleware = [
  expressjwt({
    secret: md5(process.env.JWT_SECRET),
    algorithms: ['HS256'],
    requestProperty: 'user',
  }).unless(handleWhiteList),
  (err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
      throw new UnauthorizedError('未登录或登录已过期！')
    } else {
      next(err)
    }
  },
]
