const express = require('express');

const router = express.Router();

router.get('/',(req, res)=>{
  res.send('Welcome to Think Spark Home Page');

});

module.exports = router;
