const {DataTypes} = require('sequelize');
const sequelize = require('../config/config');
const Associado = require('./Associado');
const Atividade = require('./Atividade');

const Participacao= sequelize.define('Participacao', {
    codigoAssociado: {
        type: DataTypes.STRING,
        references: {
            model: Associado,
            key: 'codigoAssociado'
        }
    },

    idAtividade: {
        type: DataTypes.STRING,
        references: {
            model: Atividade,
            key: 'idAtividade'
        }
    }

});



Participacao.belongsTo(Associado, {foreignKey: 'codigoAssociado'});
Participacao.belongsTo(Atividade, {foreignKey: 'idAtividade'});


module.exports = Participacao;
