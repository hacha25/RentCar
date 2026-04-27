const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    name: String,
    brand: String,
    type: String,
    pricePerDay: Number,
    images: [String],
    image: String,
    reviews: [
        {
            user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
            name: String,
            rating: Number,
            comment: String,
            createdAt: { type: Date, default: Date.now },
        }
    ],
    numReviews: { type: Number, default: 0 },
    rating: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema, 'vehicles');
