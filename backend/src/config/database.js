const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('ucp1_library', 'root', 'Duta123.', {
  host: '127.0.0.1',
  port: 3309,
  dialect: 'mysql',
  logging: false
});

module.exports = sequelize;
