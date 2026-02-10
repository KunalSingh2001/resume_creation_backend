const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Templete = sequelize.define('Templete', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: true
    },
    sub_title: {
        type: DataTypes.STRING,
        allowNull: true
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: true
    },
}, {
    tableName: 'templates',
    timestamps: true,
    freezeTableName: true
});

module.exports = Templete;
