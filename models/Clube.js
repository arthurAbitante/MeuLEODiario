const {DataTypes} = require('sequelize');
const sequelize = require('../config/config');

const Clube = sequelize.define('Clube', {

idClube: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
nome: DataTypes.STRING,
cidade: DataTypes.STRING,
cep: DataTypes.STRING
}, {timestamps: false});


module.exports = Clube;