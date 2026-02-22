const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Suite = require('./Suite');

const Case = sequelize.define('Case', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING, // 'PASS', 'FAIL', 'SKIP'
        allowNull: false
    },
    duration: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    error_message: {
        type: DataTypes.TEXT
    },
    stack_trace: {
        type: DataTypes.TEXT
    }
});

Case.belongsTo(Suite);
Suite.hasMany(Case);

module.exports = Case;
