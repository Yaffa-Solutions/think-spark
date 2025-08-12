
const dbconnection = require('config/config');

const insertUser=(username,password ,first_name , last_name , birth_date)=>{
    return dbconnection.query(`inset into users (username,password ,first_name , last_name , birth_date) values($1,$2,$3,$4,$5)`,[username,password ,first_name , last_name , birth_date]);
}

