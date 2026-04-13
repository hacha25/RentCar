const express = require('express')
const router = express.Router()
const {createReservation, getReservations, getMyReservations,cancelReservation, confirmReservation} = require('../controllers/reservationController')

const {protect, admin}= require('../middleware/authMiddleware')

router.post('/', protect, createReservation)
router.get('/', protect,admin, getReservations)
router.get('/my', protect, getMyReservations)
router.put('/:id/confirm', protect, admin, confirmReservation)
router.put('/:id/cancel', protect, cancelReservation)

module.exports = router