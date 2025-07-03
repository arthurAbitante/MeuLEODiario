const {DataTypes} = require('sequelize');
const sequelize = require('../config/config');
const Associado = require('./Associado');
const Clube = require('./Clube');

const AssociacaoClube = sequelize.define('AssociacaoClube', {
    codigoAssociado: {
        type: DataTypes.STRING,
        references: {
            model: Associado,
            key: 'codigoAssociado'
        }
    },

    idClube: {
        type: DataTypes.INTEGER,
        references: {
            model: Clube,
            key: 'idClube'
        }
    },
    status: DataTypes.STRING,
    tipo: DataTypes.STRING,
    cargo: DataTypes.STRING,
    dataIngressoPreLEO: DataTypes.STRING,
    dataPosseClube: DataTypes.STRING,
    dataDesligamento: DataTypes.STRING,
    dataPosseLions: DataTypes.STRING,
    acaoTrimestre: DataTypes.STRING

});



AssociacaoClube.belongsTo(Associado, {foreignKey: 'codigoAssociado'});
AssociacaoClube.belongsTo(Clube, {foreignKey: 'idClube'});


module.exports = AssociacaoClube;

/*
const HistoricoPreco = sequelize.define('HistoricoPreco', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    ProdutoId: {
        type: DataTypes.INTEGER,
        references: {
            model: Produto,
            key: 'Id',
        },
    },
    preco: DataTypes.DOUBLE,
}, {timestamps: false});

HistoricoPreco.belongsTo(Produto, {foreignKey: 'ProdutoId'});

module.exports = HistoricoPreco;*/