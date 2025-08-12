
const {readFileSync} = require('fs');

const {join} = require('path');
const connection = require('../config/config');

const sql = readFileSync(join(__dirname,"build.sql"));


connection.query(sql).then(() => {
    console.log("build created successfully");
}).catch((err) => {
    console.error('failed to build ',err.stack);
});