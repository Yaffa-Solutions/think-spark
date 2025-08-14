const dbConnection = require('../../database/connection');

const getAllNotes = () => {
  return dbConnection.query(`SELECT * FROM notes`);
};

const getNoteByID = (id) => {
  return dbConnection.query(`SELECT * FROM notes WHERE id =$1 `, [id]);
};

const getNotesByTopicID = (topic_id) => {
  return dbConnection.query(`SELECT * FROM notes WHERE topic_id =$1`, [
    topic_id,
  ]);
};
const addNote = (topic_id, title, description, context, status, note_type) => {
  return dbConnection.query(
    `INSERT INTO notes(topic_id , title,description,context,status,note_type)
     VALUES($1,$2,$3,$4,$5,$6)  RETURNING*`,
    [topic_id, title, description, context, status, note_type]
  );
};
const updateNote = (
  id,
  topic_id,
  title,
  description,
  context,
  status,
  note_type,
  updated_at
) => {
  return dbConnection.query(
    `UPDATE notes 
    SET topic_id =$2 , title=$3,description=$4,context=$5,status=$6,note_type=$7,updated_at=$8 WHERE id =$1  RETURNING*`,
    [id, topic_id, title, description, context, status, note_type, updated_at]
  );
};

const deleteNote = (id) => {
  return dbConnection.query(`DELETE FROM notes WHERE   id=$1  RETURNING* `, [
    id,
  ]);
};

module.exports = {
  getAllNotes,
  getNoteByID,
  getNotesByTopicID,
  addNote,
  updateNote,
  deleteNote,
};
