const mysql = require('mysql2/promise');
let connection;

async function connectToDatabase() {
    try {
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '', // your MySQL password
            database: 'node_api' // your database name
        });
        console.log('Database connected successfully');
    } catch (err) {
        console.error('Error connecting to the database:', err);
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
                console.error('Error closing the database connection:', err);
            } else {
                console.log('Database connection closed successfully');
            }
        });
    }
}

module.exports = { connectToDatabase, getConnection, closeConnection };
