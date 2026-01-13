/**
 * 挑选props里面包含的字段
 * @param {Object} target
 * @param  {...String} props
 * @returns {Object} 返回一个新的对象，包含了在props中的字段
 */
exports.pickProps = (target, ...props) => {
  const result = {}
  for (const prop of props) {
    result[prop] = target[prop]
  }
  return result
}

/**
 * 挑选props里面不包含的字段
 * @param {Object} target
 * @param  {...String} props
 * @returns {Object} 返回一个新的对象，删除了props中的字段
 */
exports.filterProps = (target, ...props) => {
  const result = {}
  for (const key in target) {
    if (Object.prototype.hasOwnProperty.call(target, key)) {
      if (!props.includes(key)) {
        result[key] = target[key]
      }
    }
  }
  return result
}

/**
 * 根据扩展名获取 Content-Type
 * @param {*} extension
 * @returns
 */
exports.getContentType = (extension) => {
  const contentTypeMap = {
    // 图片
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    webp: 'image/webp',
    svg: 'image/svg+xml',
    ico: 'image/x-icon',
    bmp: 'image/bmp',

    // 其他文件类型
    pdf: 'application/pdf',
    zip: 'application/zip',
    txt: 'text/plain',
    html: 'text/html',
    css: 'text/css',
    js: 'application/javascript',
    json: 'application/json',
  }

  return contentTypeMap[extension] || 'application/octet-stream'
}
