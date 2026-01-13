const sequelize = require('./dbConnect')
const initModel = require('./initModel')
const setupAssociations = require('./relation')

//同步模型
;(async () => {
  try {
    // 设置模型关系
    const relationInfo = await setupAssociations(sequelize)
    console.info(relationInfo)
    // 同步表
    await sequelize.sync({ alter: true })
    console.info('🟢 All models have been successfully synchronized.')
    // 初始化表默认数据
    const modelInfo = await initModel()
    console.info(modelInfo)
  } catch (error) {
    console.error(error)
  }
})()
