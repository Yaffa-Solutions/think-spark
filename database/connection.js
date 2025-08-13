<<<<<<< Updated upstream
=======
const { Pool } = require("pg");
require('env2')('.env');

const options = require('../config/config');

module.exports = new Pool(options);
>>>>>>> Stashed changes
