const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Run = require('./Run');

const Suite = sequelize.define('Suite', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    duration: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    status: {
        type: DataTypes.STRING, // 'PASS', 'FAIL'
        allowNull: false
    }
});

Suite.belongsTo(Run);
Run.hasMany(Suite);

module.exports = Suite;
