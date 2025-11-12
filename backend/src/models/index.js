const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false,
  }
);
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection has been established successfully.");
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error.message);
  }
})();
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require("./user")(sequelize, Sequelize);
db.Property = require("./property")(sequelize, Sequelize);
db.Favorite = require("./favorite")(sequelize, Sequelize);

// Associations
db.User.hasMany(db.Property, { foreignKey: "ownerId" });
db.Property.belongsTo(db.User, { foreignKey: "ownerId" });

db.User.belongsToMany(db.Property, { through: db.Favorite, foreignKey: "userId" });
db.Property.belongsToMany(db.User, { through: db.Favorite, foreignKey: "propertyId" });

module.exports = db;
