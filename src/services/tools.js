const { validationResult } = require('express-validator')

const { ParameterError, ForbiddenError } = require('@/utils/ServiceError')

/**
 * 统一处理参数错误
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */
exports.handleValidate = (req, res, next) => {
  // 获取验证结果
  const validate = validationResult(req)
  if (!validate.isEmpty()) {
    throw new ParameterError(validate.errors.at(0).msg)
  } else {
    next()
  }
}

/**
 * 是不是管理员用户
 * @param {*} req
 * @param {*} res
 * @param {*} next
 */
exports.isAdmin = (req, res, next) => {
  if (req.user.account === process.env.DB_ADMIN_ACCOUNT) {
    next()
  } else {
    throw new ForbiddenError()
  }
}
