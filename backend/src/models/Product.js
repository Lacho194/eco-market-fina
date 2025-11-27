export default (sequelize, DataTypes) => {
  const Product = sequelize.define("Product", {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(255), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    price: { type: DataTypes.DECIMAL(10,2), defaultValue: 0.00 },
    stock: { type: DataTypes.INTEGER, defaultValue: 0 },
    image: { type: DataTypes.STRING(255), allowNull: true },
    categoryId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true }
  }, {
    tableName: "products"
  });
  return Product;
};
