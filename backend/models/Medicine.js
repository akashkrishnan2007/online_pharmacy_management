const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Medicine = sequelize.define('Medicine', {
  id:       { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name:     { type: DataTypes.STRING, allowNull: false },
  desc:     { type: DataTypes.TEXT },
  price:    { type: DataTypes.FLOAT, allowNull: false },
  image:    { type: DataTypes.STRING },
  category: { type: DataTypes.STRING },
  stock:    { type: DataTypes.INTEGER, defaultValue: 100 },
}, { timestamps: true });

module.exports = Medicine;
