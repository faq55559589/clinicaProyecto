const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const Service = sequelize.define('Service', {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    icon: {
        type: DataTypes.STRING,
        defaultValue: 'tooth' // Default icon
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true
    }
});

module.exports = Service;
