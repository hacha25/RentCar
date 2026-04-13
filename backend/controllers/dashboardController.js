const User = require('../models/User')
const Vehicle = require('../models/Vehicle')
const Reservation = require('../models/Reservation')

exports.getStats = async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const vehicleCount = await Vehicle.countDocuments();
        const reservationCount = await Reservation.countDocuments();

        // total revenu 
        const reservations = await Reservation.find({status: "confirmed"})
        const totalRevenu = reservations.reduce((c, r) => (r.totalPrice || 0) +c ,0)

        // latest reservations
        const latestReservations = await Reservation.find()
                .populate("userId", "name email")
                .populate("vehicleId", "name brand")
                .sort({createdAt: -1})
                .limit(5);
        res.json({
            userCount,
            vehicleCount,
            reservationCount,
            totalRevenu,
            latestReservations
        })
        

    } catch (error) {
        res.status(500).json({message: error.message})
    }
}