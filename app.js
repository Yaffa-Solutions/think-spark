
const express = require('express');
const { join } = require('path'); 
const port = 5000;
const app = express();
const topicRoutes = require('./src/routers/topic');


const routes = require('./src/routers/index');

app.use(express.json());
app.use(express.static(join(__dirname,"./public")));

app.set("port",process.env.PORT||5000);
app.use('/', routes);
app.use('/', homeRoute);
app.use('/api', topicRoutes);


module.exports = app;
