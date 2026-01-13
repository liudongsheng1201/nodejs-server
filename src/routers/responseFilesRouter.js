const responseFilesService = require('../services/responseFilesService')

module.exports = [
  {
    path: '/captcha', // 验证码
    method: 'get',
    handleMid: responseFilesService.getCaptcha,
    auth: false,
  },
  {
    path: '/:folder/:filename', // 图片
    method: 'get',
    handleMid: responseFilesService.getFiles,
    auth: false,
  },
]
