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

router.post('/entries', async (req, res) => {
  const { restaurantName, location, cuisine, otherCuisine, rating } = req.body ?? {};
  const selectedCuisine = cuisine === 'Other' ? otherCuisine : cuisine;

  if (
    typeof restaurantName !== 'string' || !restaurantName.trim() ||
    typeof location !== 'string' || !location.trim() ||
    typeof selectedCuisine !== 'string' || !selectedCuisine.trim()
  ) {
    return res.status(400).json({
      error: 'Enter a restaurant name, a location, and a cuisine.'
    });
  }

  const stars = typeof rating === 'string' ? Number(rating) : rating;

  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    return res.status(400).json({
      error: 'Rating must be a whole number from 1 to 5.'
    });
  }

  try {
    const entry = await Entry.create({
      restaurantName: restaurantName.trim(),
      location: location.trim(),
      cuisine: selectedCuisine.trim(),
      rating: stars
    });

    if (req.is('application/x-www-form-urlencoded')) {
      return res.redirect(303, '/');
    }

    return res.status(201).json(entry);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: 'The review did not pass validation.',
        fields: Object.keys(error.errors)
      });
    }

    console.error('Could not save entry:', error);
    return res.status(500).json({ error: 'Could not save the restaurant review.' });
  }
});

module.exports = router;