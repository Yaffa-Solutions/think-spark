
const {readFileSync} = require('fs');

const {join} = require('path');

const connection = require('../connection');
const sql = readFileSync(join(__dirname,"../seedData.sql"), "utf8");


connection.query(sql).then(() => {
    console.log("build created successfully");
}).catch((err) => {
    console.error('failed to build ',err.stack);
});