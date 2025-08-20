const express = require('express');
require('dotenv').config();

const bodyParser = require('body-parser');
const PORT = process.env.SERVER_PORT || 3001;
const { connectToDatabase, getConnection } = require('./db_config/db');

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

async function getAllUsers() {
    try {
        const connection = getConnection();
        const [rows] = await connection.query('SELECT * FROM t_user');
        return rows;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
}

app.get('/list', async (req, res) => {
    const allUsers = await getAllUsers();
    // Map only the desired fields
    const filteredUsers = allUsers.map(user => ({
        id: user.user_id,
        name: user.name,
        mobile: user.mobile
    }));

    return res.status(200).json({
        message: 'Hello, Welcome to node curd api!',
        users: filteredUsers
    });
});



app.post('/create', async (req, res) => {
    console.log(req.body);
    const { name, mobile } = req.body;
    const connection = getConnection();

    try {
        const [result] = await connection.query('INSERT INTO t_user (name, mobile) VALUES (?, ?)', [name, mobile]);
        return res.status(201).json({
            message: 'User created successfully',
            user: {
                id: result.insertId,
                name,
                mobile
            }
        });
    } catch (error) {
        console.error('Error creating user:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectToDatabase();
});