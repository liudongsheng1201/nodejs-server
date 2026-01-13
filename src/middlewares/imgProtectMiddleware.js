const fs = require('fs')
const path = require('path')
const { URL } = require('url')

const types = new Set(['.png', '.jpeg', '.gif', '.jpg', 'jpeg'])
const whiteList = ['127.0.0.1:3000']
// 图片防盗链
module.exports = async (req, res, next) => {
  const { host } = req.headers
  let { referer } = req.headers

  if (whiteList.includes(host)) {
    next()
    return
  }

  // 只处理图片类型
  if (!types.has(path.extname(req.path))) {
    next()
    return
  }

  if (referer) {
    referer = URL.parse(referer).host
  }

  if (referer && host !== referer) {
    // 说明是外部网站连接
    const logoPath = path.resolve(__dirname, '../../public/static/images', 'logo.png')
    const result = await fs.promises.readFile(logoPath)
    res.send(result).end()
    return
  }

  next()
}
