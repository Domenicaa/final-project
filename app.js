var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL, { dbName: 'FinalProject' })
  .then(function () {
    console.log('Connected to MongoDB!');
  })
  .catch(function (error) {
    console.log('Error connecting to MongoDB.');
  })

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;

  if (req.app.get('env') === 'development') {
    res.locals.error = err;
  } else {
    res.locals.error = {};
  }

  let statusCode = 500;
  if (err.status) {
    statusCode = err.status;
  }

  res.status(statusCode);
  res.render('error');
});

module.exports = app;
