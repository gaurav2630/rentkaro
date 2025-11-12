const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const db = require("../models");
require("dotenv").config();

exports.register = async (req, res) => {
  try {
    const { name, email, password, role,phoneNumber } = req.body;
    console.log("📩 Register request:", { name, email, role });

    const existing = await db.User.findOne({ where: { email } });
    if (existing) {
      console.log("❌ Email already exists:", email);
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = await db.User.create({ name, email, password, role,phoneNumber });
    console.log("✅ User created:", user.toJSON());

    res.status(201).json({ message: "User registered", user });
  } catch (err) {
    console.error("❌ Register error:", err); // log the full error object
    res.status(400).json({ error: err.message });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await db.User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ token, role: user.role });
  } catch (err) {
    console.error("❌ Login error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
