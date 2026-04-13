const Vehicle = require('../models/Vehicle')

exports.addReview = async (req, res) => {
    const {rating, comment} = req.body

    const vehicle = await Vehicle.findById(req.params.id)
    if(!vehicle){
        return res.status(404).json({message: "Vehicle not found"})
    }

    const alreadyReview = vehicle.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
    );
    if(alreadyReview) {
        return res.status(400).json({message: "Already reviewed"})
    }

    const review = {
        user : req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment
    }

    vehicle.reviews.push(review)

    vehicle.numReviews = vehicle.reviews.length;

    vehicle.rating = vehicle.reviews.reduce((acc, item) => item.rating + acc, 0) /vehicle.reviews.length;

    await vehicle.save();

    res.status(201).json({message: "Review added"})
}