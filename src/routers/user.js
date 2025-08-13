<<<<<<< Updated upstream
=======
const express = require('express');
const router = express.Router();

const userControllers = require('../controllers/user')



router.post('/user',userControllers.postUser);
router.post('/getUser', userControllers.userLogin);


module.exports = router;
>>>>>>> Stashed changes
