const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Order = sequelize.define('Order', {
  id:          { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId:      { type: DataTypes.INTEGER, allowNull: false, references: { model: User, key: 'id' } },
  items:       { type: DataTypes.JSONB, allowNull: false },
  totalAmount: { type: DataTypes.FLOAT, allowNull: false },
  status:      { type: DataTypes.ENUM('pending', 'confirmed', 'delivered', 'cancelled'), defaultValue: 'pending' },
}, { timestamps: true });

User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

module.exports = Order;
