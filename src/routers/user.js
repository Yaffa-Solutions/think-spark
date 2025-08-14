const express = require('express');
const router = express.Router();

const userControllers = require('../controllers/user');
const { trimmer } = require('../../middleware/trimmer');
const { validateDate } = require('../../middleware/validateDate');

router.post('/user', trimmer, validateDate, userControllers.postUser );
router.post('/getUser',trimmer , userControllers.userLogin );

module.exports = router;
