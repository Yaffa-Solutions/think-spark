
const express = require('express');
const { join } = require('path'); 
const port = 5000;
const app = express();
const topicRoutes = require('./src/routers/topic');


const routes = require('./src/routers/index');
const { errorHandler } = require('./middleware/errrors');
const { trimmer } = require('./middleware/trimmer');

app.use(express.json());
app.use(express.static(join(__dirname,"./public")));

app.set("port",process.env.PORT||5000);
app.use('/', routes);
app.use('/api', topicRoutes);

app.use(errorHandler);

module.exports = app;
