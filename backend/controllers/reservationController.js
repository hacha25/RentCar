const Reservation = require('../models/Reservation')
const Vehicle = require('../models/Vehicle')

const updatePastReservations = async () => {
    const currentDate = new Date();
    // Update confirmed to completed if endDate has passed
    await Reservation.updateMany(
        { status: 'confirmed', endDate: { $lt: currentDate } },
        { $set: { status: 'completed' } }
    );
    // Update pending to expired if endDate has passed
    await Reservation.updateMany(
        { status: 'pending', endDate: { $lt: currentDate } },
        { $set: { status: 'expired' } }
    );
};

// CREATE RESERVATION
exports.createReservation = async (req, res) => {
    const { vehicleId, startDate, endDate } = req.body
    const vehicle = await Vehicle.findById(vehicleId)

    try {
        // check date
        if (new Date(startDate) >= new Date(endDate)) {
            return res.status(400).json({ message: "invalide dates" })
        }

        // check available
        const existReservation = await Reservation.findOne({
            vehicleId,
            status: { $ne: "cancelled" },
            $or: [
                {
                    startDate: { $lte: new Date(endDate) },
                    endDate: { $gte: new Date(startDate) },
                }
            ]
        })

        if (existReservation) {
            return res.status(400).json({ message: "Vehicle already booked in these days" })
        }

        // create 
        const days = (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)
        const totalPrice = days * vehicle.pricePerDay
        const reservation = await Reservation.create({
            userId: req.user._id,
            vehicleId,
            startDate,
            endDate,
            totalPrice
        })

        res.status(201).json(reservation)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// CONFIRM RESERVATION
exports.confirmReservation = async (req, res) => {
    const reservation = await Reservation.findById(req.params.id)

    if (!reservation) {
        return res.status(404).json({ message: "Reservation not Found" })
    }

    if (reservation.status !== 'pending') {
        return res.status(400).json({ message: "Only pending reservations can be confirmed" })
    }

    reservation.status = 'confirmed'
    await reservation.save()

    res.json(reservation)
}

// CANCELL RESERVATION 
exports.cancelReservation = async (req, res) => {
    const reservation = await Reservation.findById(req.params.id)

    if (!reservation) {
        return res.status(404).json({ message: "Reservation not Found" })
    }

    // user
    if (reservation.userId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
        return res.status(403).json({ message: "Not authorized" })
    }

    if (['cancelled', 'completed', 'expired'].includes(reservation.status)) {
        return res.status(400).json({ message: `Cannot cancel a reservation that is already ${reservation.status}` })
    }

    reservation.status = 'cancelled'
    await reservation.save()

    res.json(reservation)
}

// GET ALL RESERVATIONS 
exports.getReservations = async (req, res) => {
    await updatePastReservations();
    const reservations = await Reservation.find().populate('vehicleId', 'name brand').populate('userId', 'name email')
    res.json(reservations)
}

// GET USER RESERVATIONS

exports.getMyReservations = async (req, res) => {
    await updatePastReservations();
    const reservations = await Reservation.find({ userId: req.user._id }).populate("vehicleId", 'name brand')
    res.json(reservations)
}