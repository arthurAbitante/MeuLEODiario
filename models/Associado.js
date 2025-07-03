const {DataTypes} = require('sequelize');
const sequelize = require('../config/config');

const Associado = sequelize.define('Associado', {

codigoAssociado: {type: DataTypes.STRING, primaryKey: true},
nomeCompleto: DataTypes.STRING,
dataNascimento: DataTypes.STRING,
formacao: DataTypes.STRING,
profissao: DataTypes.STRING,
telefone: DataTypes.STRING,
endereco: DataTypes.STRING,
email: DataTypes.STRING

}, {timestamps: false});


module.exports = Associado;