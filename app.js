
const express = require('express');
const { join } = require('path'); 
const homeRoute = require('./src/routers/index');
const port = 5000;
const app = express();


app.use(express.json());
app.use(express.static(join(__dirname,"./public")));

app.set("port",process.env.PORT||5000);
app.use('/', homeRoute);

module.exports = app;