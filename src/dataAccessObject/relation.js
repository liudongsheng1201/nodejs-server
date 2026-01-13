/**
 * 表关系
 */
module.exports = function setupAssociations(sequelize) {
  const { user: User } = sequelize.models
  // 用户拥有多个联系方式
  // User.hasMany(ContactNo, { foreignKey: 'userId', as: 'ContactNo' })
  // ContactNo.belongsTo(User, { foreignKey: 'userId', as: 'ContactNo' })

  return Promise.resolve('🟢 Successfully set table relationships.')
}
