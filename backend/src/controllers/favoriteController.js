const db = require("../models");

// Add a property to favorites
exports.addFavorite = async (req, res) => {
  try {
    const favorite = await db.Favorite.create({
      userId: req.user.id,
      propertyId: req.params.propertyId,
    });
    res.json(favorite);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Remove a property from favorites
exports.removeFavorite = async (req, res) => {
  try {
    await db.Favorite.destroy({
      where: { userId: req.user.id, propertyId: req.params.propertyId },
    });
    res.json({ message: "Removed from favorites" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all favorites for logged-in user
// Get all favorites for logged-in user
exports.getFavorites = async (req, res) => {
  try {
    const favorites = await db.Favorite.findAll({
      where: { userId: req.user.id },
    });

    // ✅ Return array of property IDs
    res.json(favorites.map((fav) => fav.propertyId));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
