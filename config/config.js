const {Pool}=require('pg');

require('env2')('config.env');

if(!process.env.DB_URL) throw new Error('No DataBase URL');

const params = new URL(process.env.DB_URL);

const options={
    host:params.hostname , 
    port:params.port,
    database:params.pathname.split('/')[1],
    user:params.username,
    password:params.password
};

module.exports = new Pool(options);