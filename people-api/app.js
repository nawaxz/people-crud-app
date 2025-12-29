const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();

mongoose
  .connect('mongodb://127.0.0.1:27017/peopleDB')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error(err));
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

const personRoutes = require('./routes/personRoutes');
app.use('/person', personRoutes);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000/person');
});
