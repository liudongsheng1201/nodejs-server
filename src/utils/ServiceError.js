const ToResponse = require('./ToResponse')

/**
 * 自定义错误基类
 */
class ServiceError extends Error {
  /**
   * 自定义错误
   * @param {String} message 错误信息
   * @param {Number} code 错误码
   */
  constructor(message, code = 500) {
    super(message)
    this.code = code
  }
  toResponse() {
    return new ToResponse(null, this.message, this.code).toError()
  }
}

/**
 * 参数错误
 */
class ParameterError extends ServiceError {
  constructor(message = '参数错误！') {
    super(message, 400)
  }
}

/**
 * 认证错误
 */
class UnauthorizedError extends ServiceError {
  constructor(message = '未经授权！') {
    super(message, 401)
  }
}

/**
 * 暂无权限
 */
class ForbiddenError extends ServiceError {
  constructor(message = '暂无权限！') {
    super(message, 403)
  }
}

/**
 * 未找到错误
 */
class NotFoundError extends ServiceError {
  constructor(message = '未找到！') {
    super(message, 404)
  }
}

/**
 * 文件上传错误
 */
class UploadError extends ServiceError {
  constructor(message = '文件上传失败！') {
    super(message, 413)
  }
}

/**
 * 未知错误
 */
class UnknownError extends ServiceError {
  constructor(message = '未知错误！') {
    super(message, 500)
  }
}

module.exports = {
  ServiceError,
  NotFoundError,
  UnauthorizedError,
  UploadError,
  UnknownError,
  ParameterError,
  ForbiddenError,
}
