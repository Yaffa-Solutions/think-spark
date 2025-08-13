const express = require('express');
const { getAIResponse } = require('../controllers/topic');

const router = express.Router();

router.post('/topics', getAIResponse);

module.exports = router;
