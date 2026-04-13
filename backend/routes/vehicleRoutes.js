const express = require('express')
const router = express.Router()
const {
  getVehicles,
  getVehicle,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");
const {protect, admin} = require('../middleware/authMiddleware')


// public
router.get('/', getVehicles)
router.get('/:id', getVehicle)

// admin only
router.post('/',protect, admin, createVehicle)
router.put('/:id',protect, admin, updateVehicle)
router.delete('/:id',protect, admin, deleteVehicle)

module.exports = router
