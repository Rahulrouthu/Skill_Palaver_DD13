const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Run = sequelize.define('Run', {
    timestamp: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    status: {
        type: DataTypes.STRING, // 'PASS', 'FAIL'
        allowNull: false
    },
    total_tests: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    passed_tests: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    failed_tests: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    skipped_tests: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    duration: {
        type: DataTypes.INTEGER, // in ms
        defaultValue: 0
    },
    metadata: {
        type: DataTypes.JSON // To store commit hash, branch, etc.
    }
});

module.exports = Run;
