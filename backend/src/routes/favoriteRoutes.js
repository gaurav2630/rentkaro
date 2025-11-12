const express = require("express");
const router = express.Router();
const { addFavorite, getFavorites, removeFavorite } = require("../controllers/favoriteController");
const auth = require("../middleware/authMiddleware");

// Add a property to favorites
router.post("/:propertyId", auth("customer"), addFavorite);

// Remove a property from favorites
router.delete("/:propertyId", auth("customer"), removeFavorite);

// Get all favorites for the logged-in user
router.get("/", auth("customer"), getFavorites);

module.exports = router;
