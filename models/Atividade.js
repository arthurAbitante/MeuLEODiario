const {DataTypes} = require('sequelize');
const sequelize = require('../config/config');
const Clube = require('./Clube');


const Atividade = sequelize.define('Atividade', {
    idAtividade: {type: DataTypes.STRING, primaryKey: true},

    idClube: {
        type: DataTypes.INTEGER,
        references: {
            model: Clube,
            key: 'idClube'
        }
    },
    anoLeoistico: DataTypes.STRING,
    trimestre: DataTypes.STRING,
    tituloAtividade: DataTypes.STRING,
    tipoAtividade: DataTypes.STRING,
    dataAtividade: DataTypes.STRING,
    localAtividade: DataTypes.STRING,
    duracaoAtividade: DataTypes.STRING,
    resumoAtividade: DataTypes.STRING,
    fotoOficial: DataTypes.STRING
    
});



Atividade.belongsTo(Clube, {foreignKey: 'idClube'});



module.exports = Atividade;
