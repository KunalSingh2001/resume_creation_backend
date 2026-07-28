const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth/authController');
const verifyUser = require('../middlewares/verifyUser');

router.get('/genrate-unique-uid', authController.genrateUniueUID);
router.post('/login', authController.loginByGoogle);
router.get('/current-user', verifyUser, authController.getCurrentUser);
router.get('/logout', verifyUser, authController.logout);
module.exports = router;
