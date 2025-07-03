const {DataTypes} = require('sequelize');
const sequelize = require('../config/config');
const Atividade = require('./Atividade');

const ParticipacaoAtividade = sequelize.define('ParticipacaoAtividade', {
    idAtividade: {
        type: DataTypes.STRING,
        references: {
            model: Atividade,
            key: 'idAtividade'
        }
    },
    tipoParticipante: DataTypes.STRING,
    quantidade: DataTypes.INTEGER
});

ParticipacaoAtividade.belongsTo(Atividade, {foreignKey: 'idAtividade'});

module.exports = ParticipacaoAtividade;
