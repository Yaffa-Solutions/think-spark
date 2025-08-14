const dbConnection = require('../../database/connection');

const getAllNotes = () => {
  return dbConnection.query(`select * from notes`);
};

const getNoteByID = (id) => {
  return dbConnection.query(`select * from notes where id =$1 `, [id]);
};

const getNotesByTopicID = (topic_id) => {
  return dbConnection.query(`select * from notes where topic_id =$1`, [
    topic_id
  ]);
};

const addNote = (topic_id,{ title, description, context, status, note_type}) => {
  return dbConnection.query(
    `insert into notes(topic_id , title,description,context,status,note_type)
    values($1,$2,$3,$4,$5,$6) returning*`,
    [topic_id, title, description, context, status, note_type]
  );
};
const updateNote = (id,{topic_id,title,description,context,status,note_type}) => {
    const updated_at = new Date();
  return dbConnection.query(
    `update notes 
    set topic_id =$2 , title=$3,description=$4,context=$5,status=$6,note_type=$7,updated_at=${updated_at} where id =$1 returning*`,
    [id, topic_id, title, description, context, status, note_type]
  );
};

const deleteNote = (id) => {
  return dbConnection.query(`delete from notes where  id=$1 returning* `, [id]);
};

module.exports = {
  getAllNotes,
  getNoteByID,
  getNotesByTopicID,
  addNote,
  updateNote,
  deleteNote,
};
