const {
  getAllNotes,
  addNote,
  deleteNote,
  updateNote,
  getNotesByTopicID,
} = require('../../models/queries/note');

const getNotes = (req, res , next) => {
  getAllNotes()
    .then(({rows , rowCount}) => {     
      res.status(200).json({
        message: 'This is the list of notes',
        data:{notes:rows},
        count: rowCount,
      });
    })
    .catch((err) => next(err));
};

const postNote = ({params:{id} , body}, res , next ) => {
 addNote(id, body)
    .then(({rows, rowCount}) => {
     res.status(201).json({ message: 'the Note is added', data:{ note:rows} , count:rowCount });
    })
    .catch((err) => next(err));
};

const deleteNotes = ({params:{id}}, res,next) => {
  deleteNote(id)
    .then(({rows , rowCount }) => {
         if (rowCount === 0) {
        throw new Error(res.status(404).json({ message: `The note was not delete , i cant found it ${id}` }));
      }
      res.status(200).json({ message: 'the Note is deleted', data:{ note: rows} , count:rowCount });
    })
    .catch((err) =>next(err));
};

const EditNote = ({params:{id} , body}, res,next) => {
  updateNote(id,body)
    .then(({rowCount , rows}) => {
      if (rowCount === 0) {
        throw new Error(res.status(404).json({ message: 'The note was not updated , i cant found it' }));
      }
      res.status(200).json({ message: 'done the note is updated', data:{note:rows} , count:rowCount });
    })
    .catch((err) => next(err));
};

const getNotesTopicID = ({params:{topic_id}}, res,next) => {
  getNotesByTopicID(topic_id)
    .then(({rowCount ,rows}) => {
      res.status(200).json({ message: `This is the List of Notes in this  Topic_Id ${topic_id}`, data: {notes:rows}, count:rowCount });
    })
    .catch((err) => next(err));
};

module.exports = { getNotes, postNote, deleteNotes, EditNote, getNotesTopicID };