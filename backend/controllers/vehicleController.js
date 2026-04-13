const Vehicle = require("../models/Vehicle");

// GET ALL
exports.getVehicles = async (req, res) => {
  try {
    const {type, brand, minPrice, maxPrice} = req.query
    let filter = {}

    // fiter by Type 
    if (type) {
      filter.type = type
    }

    // filter by brand
    if (brand) {
      filter.brand = brand
    }

    // filter by price
    if(minPrice || maxPrice) {
      filter.pricePerDay = {}
      if (minPrice) filter.pricePerDay.$gte = Number(minPrice)
      if (maxPrice) filter.pricePerDay.$lte = Number(maxPrice)
    }

    const vehicles = await Vehicle.find(filter)
    res.json(vehicles)
  } catch (err) {
    res.status(500).json({message: err.message})
  }
}

// GET ONE
exports.getVehicle = async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);

  if (!vehicle) {
    res.status(404).json({ message: "Vehicle not found" });
  }
  res.json(vehicle);
};

// CREATE VEHICLE
exports.createVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.status(201).json(vehicle);
  } catch (err) {
    res.status(403).json({ error: err });
  }
};

// UPDATE VEHICLE
exports.updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(vehicle);
  } catch (err) {
    res.status(403).json({ error: err });
  }
};

// DELETE VEHICLE 
exports.deleteVehicle = async (req, res) => {
    await Vehicle.findByIdAndDelete(req.params.id)
    res.json({message: "Vehicle deleted"})
}
