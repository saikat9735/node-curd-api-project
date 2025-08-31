const { signUpUserService, signInUserService, updatePasswordService } = require('../service/user.service');
const { error } = require('../utils/logger');

async function signUpUserController(req, res) {
    const userInfo = { ...req.body };

    try {
        const newUserDetails = await signUpUserService(userInfo);
        return res.status(201).json(newUserDetails);
    } catch (err) {
        error('Error signing up user:', err);
        return res.status(500).json({ err: 'Internal Server Error' });
    }
}

async function signInUserController(req, res) {
    const email = req.body.email;
    const password = req.body.password;
    try {
        const loginDetails = await signInUserService(email, password);
        return res.status(200).json(loginDetails);
    } catch (err) {
        error('Error in Sign in :', err);
        return req.status(500).json({ err: 'Internal Server Error' });
    }
}

async function updatePasswordController(req, res) {
    const userInfo = { ...req.body };
    try {
        const updatePasswordDetails = await updatePasswordService(userInfo);
        return res.status(200).json(updatePasswordDetails);
    } catch (err) {
        error('Error update password', err);
        return res.status(500).json({ err: err.message || 'Internal server error' });
    }
}

module.exports = {
    signUpUserController,
    signInUserController,
    updatePasswordController
};
