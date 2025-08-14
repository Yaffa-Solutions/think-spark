const express = require('express');
const router = express.Router();
const topicController = require('../controllers/topic');

router.post('/', topicController.createTopic);
router.get('/user/:userId', topicController.getTopicsByUserId);
router.put('/:id', topicController.updateTopic);
router.delete('/:id', topicController.deleteTopic);

module.exports = router;
