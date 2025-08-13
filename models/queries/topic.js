const db = require('../../database/connection');

// id
// user_id
// title
// description
// status
// topic_type
// created_at
// updated_at
const createTopic = (user_id, title, description, status, topic_type) => {
  return db
    .query(
      `INSERT INTO topics (user_id, title, description, topic_type, status)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [user_id, title, description, status, topic_type]
    )
    .then((result) => result.rows[0]);
};

const getTopicsByUserId = (userId) => {
  return db
    .query(`SELECT * FROM topics WHERE user_id = $1`, [userId])
    .then((result) => result.rows);
};

const updateTopic = (id, title, description, status, topic_type) => {
  return db
    .query(
      `UPDATE topics 
       SET title = $1, description = $2, status= $3, topic_type = $4, updated_at = NOW() 
       WHERE id = $5 RETURNING *`,
      [title, description, status,topic_type, id]
    )
    .then((result) => result.rows[0]);
};

const deleteTopic = (id) => {
  return db
    .query(`DELETE FROM topics WHERE id = $1 RETURNING *`, [id])
    .then((result) => result.rows[0]);
};

module.exports = {
  createTopic,
  getTopicsByUserId,
  updateTopic,
  deleteTopic,
};
