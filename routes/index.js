var express = require('express');
var router = express.Router();
const Entry = require('../models/Entry');

// get home page
router.get('/', async function (req, res, next) {
  try {
    const data = await Entry.find();
    res.render('index', { title: 'RATE A RESTAURANT', entries: data });
  } catch (error) {
    console.log(error);
    return res.status(500).send('Could not load restaurant reviews.');
  }
});

router.get('/entries', async (req, res) => {
  try {
    const entries = await Entry.find();
    return res.json(entries);
  } catch (error) {
    console.error('Could not load entries:', error);
    return res.status(500).json({ error: 'Could not load restaurant reviews.' });
  }
});

// POST /entries

router.post('/entries', function (req, res) {
  const form = req.body || {};

  let cuisine = form.cuisine;
  if (cuisine === 'Other') {
    cuisine = form.otherCuisine;
  }

  if (
    typeof form.restaurantName !== 'string' ||
    typeof form.location !== 'string' ||
    typeof cuisine !== 'string'
  ) {
    return res.status(400).json({
      error: 'Enter a restaurant name, a location, and a cuisine.'
    });
  }

  const restaurantName = form.restaurantName.trim();
  const location = form.location.trim();
  cuisine = cuisine.trim();

  if (!restaurantName || !location || !cuisine) {
    return res.status(400).json({
      error: 'Enter a restaurant name, a location, and a cuisine.'
    });
  }

  let rating = form.rating;
  if (typeof rating === 'string') {
    rating = Number(rating);
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({
      error: 'Rating must be a whole number from 1 to 5.'
    });
  }

  // Save the review to MongoDB.
  Entry.create({
    restaurantName: restaurantName,
    location: location,
    cuisine: cuisine,
    rating: rating
  })
    .then(function (entry) {
      if (req.is('application/x-www-form-urlencoded')) {
        return res.redirect(303, '/');
      }

      return res.status(201).json(entry);
    })
    .catch(function (error) {
      if (error.name === 'ValidationError') {
        return res.status(400).json({
          error: 'The review did not pass validation.',
          fields: Object.keys(error.errors)
        });
      }

      console.error(error);
      return res.status(500).json({
        error: 'Could not save the restaurant review.'
      });
    });
});

module.exports = router;