const { getConnection, connectToDatabase } = require('../db_config/db');

const jwt = require('jsonwebtoken');

const bcrypt = require('bcryptjs');

async function signUpUserService(userInfo) {
    const { user_name, password, phone, email, address } = userInfo;
    const bcryptpassword = bcrypt.hashSync(password);
    const connection = await getConnection();
    try {
        const [result] = await connection.query(
            'INSERT INTO t_user (user_name, email, password, phone, address) VALUES (?, ?, ?, ?, ?)',
            [user_name, email, bcryptpassword, phone, address]
        );
        return {
            id: result.insertId,
            user_name,
            phone,
            address
        };
    } catch (error) {
        console.error('Error in signup', error)
        throw error;
    }
}

async function signInUserService(email, password) {
    const connection = await getConnection();
    try {
        const [result] = await connection.query(
            'SELECT * FROM t_user WHERE email = ?',
            [email]
            // this type of query called input replacement, its prevent sql injection attack;
        ); // Here result is an array of object.
        if (!result?.[0]?.email) {
            throw new Error('Credentials not match !!');
        }
        const userPassword = bcrypt.compareSync(password, result?.[0]?.password || null);
        if (!userPassword) {
            throw new Error('Credentials not match !!');
        }

        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return { message: "Sign in Successfully !!", token: token };
    } catch (error) {
        console.error('Error in SignIn', error);
        throw error;
    }
}

async function updatePasswordService(userInfo) {
    const { email, oldPassword, newPassword } = userInfo;
    const connection = await getConnection();
    try {
        const [result] = await connection.query(
            'SELECT * FROM t_user WHERE email = ?',
            [email]
        )

        if (!result?.[0]?.email) {
            throw new Error('Credential not match !!');
        }

        const isPassword = bcrypt.compareSync(oldPassword, result?.[0]?.password || null);
        if (!isPassword) {
            throw new Error('password credential not match !!');
        }
        const updatePassword = bcrypt.hashSync(newPassword);
        const [updateResult] = await connection.query(
            'UPDATE t_user SET password = ?, edited_by_id = ?, edited_by_date = curdate() WHERE email= ?',
            [updatePassword, result[0].user_id, email]
        )

        return {message:"Password reset successfully !!"};

    } catch (error) {
        console.error('Error in change password : ', error);
        throw error;
    }
}

module.exports = {
    signUpUserService,
    signInUserService,
    updatePasswordService
};