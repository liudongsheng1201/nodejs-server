const ToResponse = require('@/utils/ToResponse')

const routes = [
  {
    path: '/',
    method: 'get',
    auth: false,
    handleMid: [
      (req, res) => {
        res.send(new ToResponse('今天也是美好的一天！').toSuccess())
      },
    ],
  },
]

module.exports = routes
