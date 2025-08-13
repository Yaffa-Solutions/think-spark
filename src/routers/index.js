<<<<<<< Updated upstream
=======
const express = require('express');

const router = express.Router();

const userRoutes = require('../routers/user');
const noteRoutes=require('../routers/note');
router.use('/', userRoutes);
router.use('/note',noteRoutes);

module.exports = router;
>>>>>>> Stashed changes
