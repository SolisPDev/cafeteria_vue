const sequelize = require('../config/database');
const Room = require('./Room');
const Category = require('./Category');
const Product = require('./Product');
const User = require('./User');
const Order = require('./Order');
const OrderProduct = require('./OrderProduct');

const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection to SQLite has been established successfully.');
    // Sync all models. In production, use migrations instead of sync({ force: false })
    await sequelize.sync({ alter: true });
    console.log('Database synchronized');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

module.exports = {
  sequelize,
  initDB,
  Room,
  Category,
  Product,
  User,
  Order,
  OrderProduct
};
