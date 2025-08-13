<<<<<<< Updated upstream
=======
const express = require('express');
const router = express.Router();

const noteController = require('../controllers/note');

router.get('/notes', noteController.getNotes);
router.get('/:topic_id', noteController.getNotesTopicID);
router.post('/:topic_id', noteController.postNote);
router.put('/:id', noteController.EditNote);
router.delete('/:id', noteController.deleteNotes);

module.exports = router;
>>>>>>> Stashed changes
