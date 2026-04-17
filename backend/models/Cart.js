const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');
const Medicine = require('./Medicine');

const Cart = sequelize.define('Cart', {
  id:         { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId:     { type: DataTypes.INTEGER, allowNull: false, references: { model: User, key: 'id' } },
  medicineId: { type: DataTypes.INTEGER, allowNull: false, references: { model: Medicine, key: 'id' } },
  quantity:   { type: DataTypes.INTEGER, defaultValue: 1 },
}, { timestamps: true });

User.hasMany(Cart, { foreignKey: 'userId' });
Cart.belongsTo(User, { foreignKey: 'userId' });
Medicine.hasMany(Cart, { foreignKey: 'medicineId' });
Cart.belongsTo(Medicine, { foreignKey: 'medicineId' });

module.exports = Cart;
