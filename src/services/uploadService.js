const fs = require('fs')
const path = require('path')

const multer = require('multer')

const ToResponse = require('@/utils/ToResponse')

function ensureDirSync(path) {
  try {
    fs.mkdirSync(path, { recursive: true })
    return true
  } catch (error) {
    if (error.code !== 'EEXIST') {
      console.error(`❌ 创建文件夹失败: ${path}`, error)
      throw error
    }
    return true
  }
}

/**
 * 磁盘存储引擎
 */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const p = path.resolve(__dirname, '../../public/uploads', req.params.folder || 'default')
    if (ensureDirSync(p)) cb(null, p)
  },
  filename: function (req, file, cb) {
    const tsp = Date.now()
    const sign = Math.random().toString(36).slice(-6)
    const suf = path.extname(file.originalname)
    cb(null, `${tsp}-${sign}${suf}`)
  },
})

const upload = multer({ storage })

exports.upload = [
  upload.fields([{ name: 'files', maxCount: 100 }]),
  (req, res) => {
    const urls = req.files.files.map((file) => {
      return {
        url: `/res/files/${req.params.folder}/${file.filename}`,
        originalname: file.originalname,
        size: file.size,
        mimetype: file.mimetype,
      }
    })
    res.send(new ToResponse(urls, '上传成功！').toSuccess())
  },
]
