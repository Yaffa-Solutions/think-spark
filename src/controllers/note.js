const {
  getAllNotes,
  addNote,
  deleteNote,
  updateNote,
  getNotesByTopicID,
} = require('../../models/queries/note');

const getNotes = (req, res) => {
  getAllNotes()
    .then((result) => {
      if (result.rowCount === 0) {
        return res
          .status(200)
          .json({
            message: 'There are no notes , i cant found it',
            Count: result.rowCount,
          });
      }
      res.status(200).json({
        message: 'This is the list of notes ',
        Notes: result.rows,
        CountNotes: result.rowCount,
      });
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
};

const postNote = (req, res) => {
  const { topic_id } = req.params;
  const { title, description, context, status, note_type } = req.body;

  addNote(topic_id, title, description, context, status, note_type)
    .then((result) => {
      if (result.rowCount === 0) {
        return res
          .status(404)
          .json({ message: 'The note was not added , i cant found it' });
      }

      res
        .status(201)
        .json({ message: 'the Note is added ', note: result.rows });
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
};

const deleteNotes = (req, res) => {
  const { id } = req.params;
  deleteNote(id)
    .then((result) => {
      if (result.rowCount === 0) {
        return res
          .status(404)
          .json({ message: 'The note was not deleted , i cant found it' });
      }
      res
        .status(200)
        .json({ message: 'the Note is deleted ', note: result.rows });
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
};

const EditNote = (req, res) => {
  const { id } = req.params;
  const { topic_id, title, description, context, status, note_type } = req.body;

  const updated_at = new Date();
  updateNote(
    id,
    topic_id,
    title,
    description,
    context,
    status,
    note_type,
    updated_at
  )
    .then((result) => {
      if (result.rowCount === 0) {
        return res
          .status(404)
          .json({ message: 'The note was not updated , i cant found it' });
      }
      res
        .status(200)
        .json({ message: 'done the note is updated ', note: result.rows });
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
};

const getNotesTopicID = (req, res) => {
  const { topic_id } = req.params;

  getNotesByTopicID(topic_id)
    .then((result) => {
      if (result.rowCount === 0) {
        return res
          .status(404)
          .json({ message: `No notes found for topic_id ${topic_id} ` });
      }
      res
        .status(200)
        .json({
          message: `This is the List of Notes in this  Topic_Id ${topic_id} `,
          notes: result.rows,
        });
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
};

module.exports = { getNotes, postNote, deleteNotes, EditNote, getNotesTopicID };
