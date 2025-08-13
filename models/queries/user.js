<<<<<<< Updated upstream
=======
const dbConnection = require('../../database/connection');

const insertUser = (username, password, first_name, last_name, birth_date) => {
  return dbConnection.query(
    `insert into users (username,password ,first_name , last_name , birth_date) values($1,$2,$3,$4,$5) returning*`,
    [username, password, first_name, last_name, birth_date]
  );
};

const getUser = (username, password) => {
  return dbConnection.query(
    `SELECT username, password FROM users WHERE username=$1 AND password=$2`,
    [username, password]
  );
};

module.exports = { insertUser, getUser };
>>>>>>> Stashed changes
