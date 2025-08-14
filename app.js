
const express = require('express');
const { join } = require('path'); 
const port = 5000;
const app = express();

const routes = require('./src/routers/index');
const errors = require('./middleware/errrors');

app.use(express.json());
app.use(express.static(join(__dirname,"./public")));

app.set("port",process.env.PORT||5000);
app.use('/', routes);
app.use(errors);


module.exports = app;
