const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    vehicleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
    },
    startDate: Date,
    endDate: Date,
    totalPrice: Number,
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed', 'expired'],
        default: 'pending'
    }
}, {timestamps: true});

module.exports = mongoose.model("Reservation", reservationSchema, 'reservations');
