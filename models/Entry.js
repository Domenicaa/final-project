const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    // define the structure of this collection
    location: String,
    restaurantName: String,
    cuisine: String,
    rating: Number,

});

module.exports = mongoose.model('Entry', schema);