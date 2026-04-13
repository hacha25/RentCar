const cloudinary = require('../config/cloudinary')
const streamifier = require("streamifier");

exports.uploadImage = async (req, res) => {
  try {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "carrent" },
      (error, result) => {
        if (result) {
          res.json({ imageUrl: result.secure_url });
        } else {
          res.status(500).json({ error });
        }
      }
    );

    streamifier.createReadStream(req.file.buffer).pipe(stream);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};