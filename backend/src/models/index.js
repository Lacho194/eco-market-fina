import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";

import UserModel from "./User.js";
import CategoryModel from "./Category.js";
import ProductModel from "./Product.js";
import ProductImageModel from "./ProductImage.js";

let User, Category, Product, ProductImage;

export function initModels() {
  User = UserModel(sequelize, DataTypes);
  Category = CategoryModel(sequelize, DataTypes);
  Product = ProductModel(sequelize, DataTypes);
  ProductImage = ProductImageModel(sequelize, DataTypes);

  // Associations
  Category.hasMany(Product, { foreignKey: "categoryId", as: "products" });
  Product.belongsTo(Category, { foreignKey: "categoryId", as: "category" });

  Product.hasMany(ProductImage, { foreignKey: "product_id", as: "images", onDelete: "CASCADE" });
  ProductImage.belongsTo(Product, { foreignKey: "product_id", as: "product" });

  return { User, Category, Product, ProductImage };
}

export const getModels = () => {
  if (!User) initModels();
  return { User, Category, Product, ProductImage };
};
