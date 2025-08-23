const joi = require('joi');

const signUpValidationSchema = joi.object({
    user_name: joi.string().min(3).required(),
    password: joi.string().min(6).max(6).required(),
    email: joi.string().email().required(),
    phone: joi.string().pattern(/^[0-9]{10}$/).required(),
    address: joi.string().min(3).required()
});

const signInValidateSchema = joi.object({
    email : joi.string().email().required(),
    password : joi.string().min(6).max(6).required()
});

const updatePasswordValidateSchema = joi.object({
    email:joi.string().email().required(),
    oldPassword:joi.string().min(6).max(6).required(),
    newPassword:joi.string().min(6).max(6).required(),
})

module.exports = {
    signUpValidationSchema,
    signInValidateSchema,
    updatePasswordValidateSchema
};