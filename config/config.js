require('env2')('.env');

const database = {name:process.env.DB_NAME || 'default_db'};

module.exports={
    database , 
    port:process.env.PORT || 5000 , 
    host:process.env.HOST || 'localhost',
    geminiApiKey: process.env.GEMINI_API_KEY,
}