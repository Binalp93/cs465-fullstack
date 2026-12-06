const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
const tripsList = async (req, res) => {
  try {
    const q = await Model.find({}).exec();
    if (!q || q.length === 0) {
      return res.status(404).json({ message: 'No trips found' });
    }
    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// GET: /trips/:tripCode - lists a single trip
const tripsFindByCode = async (req, res) => {
  try {
    const q = await Model.find({ code: req.params.tripCode }).exec();
    if (!q || q.length === 0) {
      return res.status(404).json({ message: `Trip ${req.params.tripCode} not found` });
    }
    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// POST: /trips - adds a new trip
const tripsAddTrip = async (req, res) => {
  try {
    const newTrip = new Trip({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });
    const q = await newTrip.save();
    return res.status(201).json(q);
  } catch (err) {
    return res.status(400).json({ message: 'Could not add trip', error: err.message });
  }
};

// PUT: /trips/:tripCode - updates an existing trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const q = await Model.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
      },
      { returnDocument: 'after', runValidators: true }
    ).exec();
    if (!q) {
      return res.status(404).json({ message: `Trip ${req.params.tripCode} not found` });
    }
    return res.status(200).json(q);
  } catch (err) {
    return res.status(400).json({ message: 'Could not update trip', error: err.message });
  }
};

// DELETE: /trips/:tripCode - deletes a trip
const tripsDeleteTrip = async (req, res) => {
  try {
    const q = await Model.findOneAndDelete({ code: req.params.tripCode }).exec();
    if (!q) {
      return res.status(404).json({ message: `Trip ${req.params.tripCode} not found` });
    }
    return res.status(200).json({ message: `Trip ${req.params.tripCode} deleted` });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};