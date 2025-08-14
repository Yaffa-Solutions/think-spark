const { Pool } = require('pg');
require('env2')('.env');

const { app } = require('../config/config');

console.log(app.database);
module.exports = new Pool({
  connectionString: app.database,
});
