const md5 = require('md5')

// 初始化模型
const User = require('./models/User')

// 初始化User
const initUser = async () => {
  function createAdmin() {
    User.create({
      account: process.env.DB_ADMIN_ACCOUNT,
      password: md5(process.env.DB_ADMIN_PASSWORD),
      name: process.env.DB_ADMIN_NAME,
    })
  }
  // 初始化user表
  const userCount = await User.count()
  if (userCount === 0) {
    createAdmin()
  } else {
    const admin = await User.findOne({
      where: { account: process.env.DB_ADMIN_ACCOUNT },
    })
    if (!admin) {
      createAdmin()
    }
  }
}

module.exports = async function initModel() {
  await initUser()
  return Promise.resolve('🟢 Data initialization completed.')
}
