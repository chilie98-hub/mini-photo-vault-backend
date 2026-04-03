const express = require("express");
const { getImages, saveImage } = require("../controllers/imageController");

const router = express.Router();

router.post("/images", saveImage);
router.get("/images", getImages);

module.exports = router;
