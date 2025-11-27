export default (sequelize, DataTypes) => {
  const ProductImage = sequelize.define("ProductImage", {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    product_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    image_url: { type: DataTypes.STRING(255), allowNull: false }
  }, {
    tableName: "product_images",
    createdAt: "createdAt",
    updatedAt: false
  });
  return ProductImage;
};
