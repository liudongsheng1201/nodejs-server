const fs = require('fs').promises
const path = require('path')

const svgCaptcha = require('svg-captcha')

const mark = require('@/utils/mark')
const { getContentType } = require('@/utils/tools')

const waterImg = path.resolve(__dirname, '../../public/static/images', 'logo.png')

/**
 * 验证码
 */
exports.getCaptcha = [
  async (req, res) => {
    const captcha = svgCaptcha.createMathExpr({
      ignoreChars: 'ilL10oO',
    })
    req.session.captcha = captcha.text
    console.log(req.session, '保存seeion')

    res.type('svg')
    res.status(200).send(captcha.data)
  },
]

/**
 * 获取文件
 */
exports.getFiles = [
  async (req, res) => {
    const originImg = path.resolve(
      __dirname,
      '../../public/uploads',
      req.params.folder,
      req.params.filename,
    )

    // 获取文件扩展名
    const extension = path.extname(req.params.filename).toLowerCase().replace('.', '')
    res.setHeader('Content-Type', getContentType(extension))
    try {
      const bf = await mark(originImg, waterImg)
      res.send(bf)
    } catch {
      const fileBuffer = await fs.readFile(originImg)
      res.send(fileBuffer)
    }
  },
]
