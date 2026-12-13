var express = require('express');
var router = express.Router();
const Entry = require('../models/Entry');

/* GET home page. */
router.get('/', async function(req, res, next) {
  try {
    const data = await Entry.find();
    res.render('index', { title: 'RATE A RESTAURANT', entries: data });
  } catch (error) {
    console.log(error);
    res.send('Something went wrong');
  }
});

module.exports = router;