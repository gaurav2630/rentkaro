module.exports = (sequelize, DataTypes) => {
  const Property = sequelize.define("Property", {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    location: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.FLOAT, allowNull: false },
  });
  return Property;
};
