const Image = require("../models/Image");

const MAX_RESULTS = 100;

function validateImagePayload(body) {
  const requiredFields = ["imageUrl", "device", "date", "location", "originalSize", "compressedSize"];
  const missingFields = requiredFields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || value === "";
  });

  if (missingFields.length > 0) {
    return `Missing required fields: ${missingFields.join(", ")}`;
  }

  const originalSize = Number(body.originalSize);
  const compressedSize = Number(body.compressedSize);

  if (!Number.isFinite(originalSize) || originalSize < 0) {
    return "originalSize must be a valid non-negative number.";
  }

  if (!Number.isFinite(compressedSize) || compressedSize < 0) {
    return "compressedSize must be a valid non-negative number.";
  }

  return null;
}

async function saveImage(req, res, next) {
  try {
    const validationError = validateImagePayload(req.body);
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const image = await Image.create({
      imageUrl: req.body.imageUrl.trim(),
      device: String(req.body.device || "").trim(),
      date: String(req.body.date || "").trim(),
      location: String(req.body.location || "").trim(),
      originalSize: Number(req.body.originalSize),
      compressedSize: Number(req.body.compressedSize)
    });

    return res.status(201).json({
      success: true,
      data: image
    });
  } catch (error) {
    next(error);
  }
}

async function getImages(req, res, next) {
  try {
    const limit = Math.min(Number(req.query.limit) || 50, MAX_RESULTS);

    const images = await Image.find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,
      data: images
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  saveImage,
  getImages
};
