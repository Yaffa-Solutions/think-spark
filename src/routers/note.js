
const express = require('express');
const router = express.Router();

const noteController = require('../controllers/note');
const { trimmer } = require('../../middleware/trimmer');

router.get('/notes', noteController.getNotes);
router.get('/:topic_id', noteController.getNotesTopicID);
router.post('/:topic_id', trimmer,noteController.postNote);
router.put('/:id',trimmer, noteController.EditNote);
router.delete('/:id', noteController.deleteNotes);

module.exports = router;

