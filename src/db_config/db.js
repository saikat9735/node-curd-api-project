const mysql = require('mysql2/promise');
let connection;

function connectToDatabase() {
    mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '', // your MySQL password
        database: 'suprhwhi_pmbi25' // your database name
    }).then(conn => {
        connection = conn;
        console.log('Database connected successfully');
    }).catch(err => {
        console.error('Error connecting to the database:', err);
    });
}

function getConnection() {
    if (!connection) {
        connectToDatabase();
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
