const express = require('express');

const router = express.Router();

const userRoutes = require('../routers/user');
const noteRoutes=require('../routers/note');
const topicRoutes = require('../routers/topic');
router.use('/', userRoutes);
router.use('/note',noteRoutes);
router.use('/topic', topicRoutes);


router.get('/',(req, res)=>{
  res.send('Welcome to Think Spark Home Page');

});

module.exports = router;
