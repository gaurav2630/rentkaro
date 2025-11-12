const express = require("express");
const router = express.Router();
const { createProperty, getProperties } = require("../controllers/propertyController");
const auth = require("../middleware/authMiddleware");
const propertyController = require("../controllers/propertyController");
router.get("/", getProperties);
router.post("/", auth("owner"), createProperty);
router.get("/:id", propertyController.getProperty);

module.exports = router;
