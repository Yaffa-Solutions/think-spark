require('env2')(process.env.NODE_ENV === 'production'
    ? '.env.prod'
    : process.env.NODE_ENV === 'test'
      ? '.env.test'
      : '.env'
);
console.log('process.env.NODE_ENV raw:', process.env.NODE_ENV);
console.log('Connecting to:', process.env.DB_URL);

if (!process.env.DB_URL) throw new Error('No DataBase URL');

const database = new URL(process.env.DB_URL);

module.exports={
    database , 
    port:process.env.PORT || 5000 , 
    host:process.env.HOST || 'localhost',
    geminiApiKey: process.env.GEMINI_API_KEY,
}
module.exports = {
  host: database.hostname,
  port: database.port,
  database: database.pathname.split('/')[1],
  user: database.username,
  password: database.password,
  ssl: {
    rejectUnauthorized: false
  }
};

