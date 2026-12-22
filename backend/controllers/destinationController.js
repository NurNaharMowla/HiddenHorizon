
const Destination = require("../models/Destination");

// GET ALL DESTINATIONS
exports.getDestinations = async (req, res) => {
  try {
    const { district, category, search } = req.query;

    const filter = { verified: true };

    if (district) filter.district = district;
    if (category) filter.category = category;

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { district: { $regex: search, $options: "i" } }
      ];
    }

    const destinations = await Destination.find(filter)
      .sort({ createdAt: -1 });

    res.json(destinations);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE DESTINATION
exports.getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findOne({
      _id: req.params.id,
      verified: true
    });

    if (!destination) {
      return res.status(404).json({
        message: "Destination not found"
      });
    }

    res.json(destination);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE DESTINATION
exports.createDestination = async (req, res) => {
  try {
    const destination = await Destination.create(req.body);

    res.status(201).json({
      message: "Destination created",
      destination
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE DESTINATION
exports.updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!destination) {
      return res.status(404).json({
        message: "Destination not found"
      });
    }

    res.json(destination);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE DESTINATION
exports.deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(
      req.params.id
    );

    if (!destination) {
      return res.status(404).json({
        message: "Destination not found"
      });
    }

    res.json({ message: "Destination deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

