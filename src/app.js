const path = require('path')

const cookieParser = require('cookie-parser')
const express = require('express')
const session = require('express-session')
const logger = require('morgan')

// 引入 dotenv 模块
require('dotenv').config()
if (process.env.DEVELOPMENT === 'true') {
  require('module-alias/register')
}

const { tokenMiddleware, addWhiteList } = require('@/middlewares/tokenMid')
const routingTable = require('@/routers')
const { ServiceError, UnknownError, NotFoundError } = require('@/utils/ServiceError')

// 初始化数据持久层
require('@/dataAccessObject')

const app = express()

// 图片防盗链
app.use(require('@/middlewares/imgProtectMiddleware'))
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: true,
    saveUninitialized: true,
  })
)
app.use(logger('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())

// 设置静态文件目录
const staticPath =
  process.env.NODE_ENV === 'production'
    ? path.join(process.cwd(), 'public') // 打包后使用绝对路径
    : path.join(__dirname, '../public') // 开发环境使用相对路径
app.use(express.static(staticPath))

// token
app.use(...tokenMiddleware)
// 注入用户信息
app.use(require('./middlewares/injectUserMiddleward'))
for (const key in routingTable) {
  const routes = routingTable[key]
  // 注册路由
  app.use(key, routes.router)
  routes.forEach((r) => {
    if (!r.auth) {
      // 添加路由白名单
      let path = key + r.path
      if (path.endsWith('/')) {
        path = path.slice(0, path.length - 1)
      }
      addWhiteList(path, r.method)
    }
  })
}

// catch 404 and forward to error handler
app.use(function (err, req, res, next) {
  next(err || new NotFoundError())
})

// error handler
app.use(function (err, req, res, next) {
  console.error('\x1b[31m%s\x1b[0m', '错误详情:', {
    message: err.message,
    stack: err.stack,
    name: err.name,
    code: err.code,
  })
  if (err instanceof ServiceError) {
    res.send(err.toResponse())
  } else {
    res.send(new UnknownError(err.message).toResponse())
  }
})

module.exports = app
