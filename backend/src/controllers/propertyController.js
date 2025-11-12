const db = require("../models");

// ✅ Create property
exports.createProperty = async (req, res) => {
  try {
    const { title, description, location, price } = req.body;
    const property = await db.Property.create({
      title,
      description,
      location,
      price,
      ownerId: req.user.id,
    });
    res.json(property);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Get all properties (with optional location filter)
exports.getProperties = async (req, res) => {
  try {
    const { location } = req.query;
    const where = location ? { location } : {};
    const properties = await db.Property.findAll({
      where,
      include: [{ model: db.User, attributes: ["email"] }], // include owner email
    });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get a single property by ID (with owner info)
exports.getProperty = async (req, res) => {
  try {
    const property = await db.Property.findByPk(req.params.id, {
      include: [{ model: db.User, attributes: ["email","phoneNumber"] }],
    });

    if (!property) return res.status(404).json({ message: "Property not found" });

    res.json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
