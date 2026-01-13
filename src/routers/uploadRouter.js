const uploadService = require('../services/uploadService')

module.exports = [
  {
    path: '/:folder',
    method: 'post',
    handleMid: uploadService.upload,
  },
]
