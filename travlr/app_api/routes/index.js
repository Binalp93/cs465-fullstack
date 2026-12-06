const express = require('express');
const router = express.Router();

// Import the controllers we will route
const tripsController = require('../controllers/trips');

// /trips: GET lists all trips, POST adds a trip
router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(tripsController.tripsAddTrip);

// /trips/:tripCode: GET one trip, PUT updates it, DELETE removes it
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(tripsController.tripsUpdateTrip)
  .delete(tripsController.tripsDeleteTrip);

module.exports = router;