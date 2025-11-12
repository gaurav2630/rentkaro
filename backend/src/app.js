const express = require("express");
const cors = require("cors");
const db = require("./models");

const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/properties", propertyRoutes);
app.use("/favorites", favoriteRoutes);

app.get("/", (req, res) => res.json({ ok: true, service: "rentkaro-backend" }));

db.sequelize
  .sync({ alter: true })
  .then(() => console.log("✅ Database synced with models"))
  .catch((err) => console.error("❌ Error syncing DB:", err.message));

app.get("/testdb", async (req, res) => {
  try {
    const usersCount = await db.User.count();
    return res.json({ db: "ok", users: usersCount });
  } catch (err) {
    return res.status(500).json({ db: "error", message: err.message });
  }
});

module.exports = app;
