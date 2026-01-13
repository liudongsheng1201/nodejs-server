const { body, param } = require('express-validator')

const usersDao = require('@/dataAccessObject/daos/userDao')
const { grantToken, analysisToken } = require('@/middlewares/tokenMid')
const { ParameterError, UnauthorizedError } = require('@/utils/ServiceError')
const { filterProps, pickProps } = require('@/utils/tools')
const ToResponse = require('@/utils/ToResponse')

const { isAdmin, handleValidate } = require('./tools')

/**
 * 登录
 */
exports.login = [
  body('account')
    .notEmpty()
    .withMessage('账号不能为空！')
    .isLength({ min: 3, max: 20 })
    .withMessage('账号长度为3~20个字符！'),
  body('password')
    .notEmpty()
    .isLength({
      min: 6,
      max: 36,
    })
    .withMessage('密码不能为空！'),
  body('name').optional().isLength({ min: 2, max: 10 }).withMessage('昵称长度为2~10个字符！'),
  handleValidate,
  async (req, res) => {
    // 验证码逻辑
    // console.log(req.session.captcha, 'session');

    const result = await usersDao.exist(req.body)
    // 说明登录成功！
    if (result && result.dataValues) {
      const data = filterProps(result.dataValues, 'password')

      const token = grantToken(data, {
        // remember  多长时间内免登录
        expiresIn: (req.headers.remember || 1) * 60 * 60 * 24,
      })
      res.setHeader('Authorization', token)
      res.send(new ToResponse(data, '登录成功！').toSuccess())
    }
    // 登录失败！
    else {
      throw new ParameterError('账号或密码不正确！')
    }
  },
]

/**
 * 恢复登录
 */
exports.whoAmI = [
  (req, res) => {
    const userInfo = analysisToken(req.headers.authorization)
    const data = pickProps(userInfo, 'id', 'name', 'account', 'createdAt', 'updatedAt')
    // 颁发新的token
    const token = grantToken(data, {
      // remember  多长时间内免登录
      expiresIn: (req.headers.remember || 1) * 60 * 60 * 24,
    })
    res.setHeader('Authorization', token)
    res.send(new ToResponse(data).toSuccess())
  },
]

/**
 * 新增
 */
exports.createUser = [
  isAdmin,
  body('account')
    .notEmpty()
    .withMessage('账号不能为空！')
    .isLength({ min: 3, max: 20 })
    .withMessage('账号长度为3~20个字符！')
    .custom(async (account) => {
      const user = await usersDao.exist({ account })
      if (user) throw new ParameterError('用户名已存在!')
    }),
  body('password')
    .notEmpty()
    .withMessage('密码不能为空！')
    .isLength({
      min: 6,
      max: 36,
    })
    .withMessage('密码长度最小为6个字符！'),
  body('name').optional().isLength({ min: 2, max: 10 }).withMessage('昵称长度为2~10个字符！'),
  handleValidate,
  async (req, res, next) => {
    const data = pickProps(req.body, 'account', 'password', 'name')
    const result = await usersDao.createUser(data)
    if (result && result.dataValues) {
      const newData = filterProps(result.dataValues, 'password')
      res.send(new ToResponse(newData, '新增成功！').toSuccess())
    } else {
      next()
    }
  },
]

/**
 * put 修改
 */
exports.updateUser = [
  param('id').notEmpty(),
  body('name').optional().isLength({ min: 2, max: 10 }).withMessage('昵称长度为2~10个字符！'),
  handleValidate,
  async (req, res) => {
    const { oldPassword } = req.body
    const updateUserId =
      req.user.account === process.env.DB_ADMIN_ACCOUNT ? req.params.id : req.user.id

    const targetUser = await usersDao.readUser(updateUserId)
    if (!targetUser) throw new ParameterError('未找到该用户！')

    // 修改id用户的信息
    const handleUpdate = async () => {
      await usersDao.updateUser(updateUserId, req.body)
      const result = await usersDao.readUser(updateUserId)
      const data = filterProps(result.dataValues, 'password')
      res.send(new ToResponse(data, '修改成功！').toSuccess())
    }

    // 管理员
    if (req.user.account.trim() === process.env.DB_ADMIN_ACCOUNT) {
      handleUpdate()
    }
    // 修改用户自己
    else {
      if (!oldPassword) throw new ParameterError('旧密码不能为空！')
      if (oldPassword !== targetUser.dataValues.password) {
        throw new ParameterError('旧密码错误！')
      } else {
        handleUpdate()
      }
    }
  },
]

/**
 * 用户详情
 * @param {String} id 用户id
 */
exports.readUser = [
  param('id').notEmpty().withMessage('缺少必要参数id！'),
  handleValidate,
  async (req, res) => {
    let findUserId = req.params.id

    // 普通用户,只能查看自己的信息
    if (req.user.account !== process.env.DB_ADMIN_ACCOUNT) {
      findUserId = req.user.id
    }

    const result = await usersDao.readUser(findUserId)
    if (result) {
      const newData = filterProps(result.dataValues, 'password')
      res.send(new ToResponse(newData).toSuccess())
    } else {
      throw new ParameterError('未查到该用户！')
    }
  },
]

/**
 * 用户列表
 * 只有管理员用户才能查询
 */
exports.userList = [
  async (req, res) => {
    const userInfo = analysisToken(req.headers.authorization)
    if (userInfo.account === process.env.DB_ADMIN_ACCOUNT) {
      const result = await usersDao.userList(req.query.page, req.query.pageSize, {
        paranoid: false,
      })
      result.rows = result.rows.map((u) => {
        return {
          ...filterProps(u.dataValues, 'password', 'deletedAt'),
          status: u.status,
        }
      })

      res.send(new ToResponse(result).toSuccess())
    } else {
      throw new UnauthorizedError('暂无权限！')
    }
  },
]

/**
 * 设置用户状态
 * 只有管理员可以设置用户状态
 */
exports.setUserStatus = [
  isAdmin,
  param('id').exists().notEmpty().withMessage('无效的id！'),
  body('status').isIn([true, false]).withMessage(`status只能是[true,false]！`),
  handleValidate,
  async (req, res) => {
    await usersDao.setUserStatus(req.params.id, req.body.status)
    const result = await usersDao.readUser(req.params.id, { paranoid: false })
    const resData = filterProps(result.dataValues, 'password')
    res.send(new ToResponse({ ...resData, status: !resData.deletedAt }).toSuccess())
  },
]
