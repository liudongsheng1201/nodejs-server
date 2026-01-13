const { Jimp } = require('jimp')

/**
 * 生成水印图片
 * @param {string} origin 原图路径
 * @param {string} water 水印图片路径
 * @param {object} options 水印图片配置
 * @param options.position  默认在右下角 center 在中间
 * @returns {Buffer} 图像buffer
 */
module.exports = async (origin, water, ext = {}) => {
  const options = {
    right: 20,
    bottom: 20,
    proportion: 0.2,
    opacitySource: 0.5,
    ...ext,
  }

  const [originImg, waterImg] = await Promise.all([Jimp.read(origin), Jimp.read(water)])
  // 按比例缩放
  const w = originImg.bitmap.width * options.proportion
  const h = originImg.bitmap.height * options.proportion

  waterImg.resize({ w, h })

  let x = originImg.bitmap.width - waterImg.bitmap.width - options.right
  let y = originImg.bitmap.height - waterImg.bitmap.height - options.bottom

  // 设置位置
  switch (options.position) {
    case 'center':
      x = (originImg.bitmap.width - waterImg.bitmap.width) / 2
      y = (originImg.bitmap.height - waterImg.bitmap.height) / 2
      break
    default:
      break
  }

  originImg.composite(waterImg, x, y, options)
  // 返回处理后的图像Buffer
  return originImg.getBuffer(originImg.mime)
}
