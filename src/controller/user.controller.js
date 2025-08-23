const { signUpUserService, signInUserService, updatePasswordService } = require('../service/user.service');

async function signUpUserController(req, res) {
    const userInfo = {...req.body};

    try {
        const newUserDetails = await signUpUserService(userInfo);
        return res.status(201).json(newUserDetails);
    } catch (error) {
        console.error('Error signing up user:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function signInUserController(req, res){
    const email = req.body.email;
    const password = req.body.password;
    try {
        const loginDetails = await signInUserService(email,password);
        return res.status(201).json(loginDetails);
    } catch (error) {
        console.log('Error in Sign in :',error);
        return req.status(500).json({ error: 'Internal Server Error' });
    }
}

async function updatePasswordController(req,res) {
    const userInfo = {...req.body};
    try {
        const updatePasswordDetails = await updatePasswordService(userInfo);
        return res.status(200).json(updatePasswordDetails);
    } catch (error) {
        console.error('Error update password', error);
        return res.status(500).json({error: error.message||'Internal server error'});
    }
}

module.exports = {
    signUpUserController,
    signInUserController,
    updatePasswordController
};
