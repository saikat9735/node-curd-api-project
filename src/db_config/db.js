const mysql = require('mysql2/promise');
const { success, error } = require('../utils/logger')
let connection;

async function connectToDatabase() {
    try {
        connection = await mysql.createConnection({
            host: process.env.HOST,
            user: process.env.USER,
            password: process.env.PASSWORD,
            database: process.env.DATABASE
        });
        success('Database connected successfully');
    } catch (err) {
        error('Error connecting to the database:', err);
    }
}

async function getConnection() {
    if (!connection) {
        await connectToDatabase();
    }
    return connection;
}

function closeConnection() {
    if (connection) {
        connection.end(err => {
            if (err) {
                error('Error closing the database connection:', err);
            } else {
                success('Database connection closed successfully');
            }
        });
    }
}

module.exports = { connectToDatabase, getConnection, closeConnection };
