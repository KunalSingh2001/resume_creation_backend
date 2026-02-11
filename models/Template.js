const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Template = sequelize.define('Template', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    thumbnail: {
        type: DataTypes.STRING,
        allowNull: true
    },
    is_premium: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    is_ats_friendly: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    ats_score: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    experience_level: {
        type: DataTypes.ENUM('fresher', 'mid', 'senior'),
        allowNull: true
    },
    category_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'categories',
            key: 'id'
        }
    },
    popularity_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: 'templates',
    timestamps: true
});

module.exports = Template;
