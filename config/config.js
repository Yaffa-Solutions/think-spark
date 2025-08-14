require('env2')('.env');
const app = {};

const NODE_ENV = process.env.NODE_ENV || 'development';
let DB_URL = '';

if (NODE_ENV === 'development') {
  DB_URL = process.env.DEV_DB_URL;
} else if (NODE_ENV === 'test') {
  DB_URL = process.env.TEST_DB_URL;
} else if (NODE_ENV === 'production') {
  DB_URL = process.env.PROD_DB_URL;
} else {
  throw new Error('No DataBase URL');
}

app.port = process.env.PORT || 3000;
app.database = DB_URL || 'like this';
app.GEMINI_API_KEY = process.env.GEMINI_API_KEY || ' ';

module.exports = { app };
