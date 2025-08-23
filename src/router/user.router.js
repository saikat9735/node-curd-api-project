const { signUpUserController, signInUserController, updatePasswordController } = require('../controller/user.controller');

const { validateBody } = require('../middelware/requestValidation');
const { signUpValidationSchema, signInValidateSchema, updatePasswordValidateSchema } = require('../schema/requestValidateSchema');

const router = require('express').Router();
router.post('/signup', validateBody(signUpValidationSchema), signUpUserController);
router.post('/signin', validateBody(signInValidateSchema), signInUserController);
router.put('/updatepassword', validateBody(updatePasswordValidateSchema), updatePasswordController);

module.exports = router;