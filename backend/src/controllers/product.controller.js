import { getModels } from "../models/index.js";
import path from "path";
import fs from "fs";

export async function getProducts(req, res) {
  try {
    const { Product, Category, ProductImage } = getModels();

    const products = await Product.findAll({
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image_url"] }
      ]
    });

    return res.json(products);
  } catch (err) {
    console.error("getProducts:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function getProductById(req, res) {
  try {
    const { Product, Category, ProductImage } = getModels();
    const { id } = req.params;

    const product = await Product.findByPk(id, {
      include: [
        { model: Category, as: "category", attributes: ["id", "name"] },
        { model: ProductImage, as: "images", attributes: ["id", "image_url"] }
      ]
    });

    if (!product) return res.status(404).json({ message: "Product not found" });

    return res.json(product);
  } catch (err) {
    console.error("getProductById:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function createProduct(req, res) {
  try {
    const { Product } = getModels();
    const { name, description, price, stock, categoryId } = req.body;

    if (!name) return res.status(400).json({ message: "name required" });

    const product = await Product.create({
      name,
      description: description || null,
      price: price || 0,
      stock: stock || 0,
      image: req.file ? req.file.filename : null,
      categoryId: categoryId || null
    });

    return res.status(201).json({
      message: "Product created",
      product
    });
  } catch (err) {
    console.error("createProduct:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
}

export async function updateProduct(req, res) {
  try {
    const { Product } = getModels();
    const { id } = req.params;
    const { name, description, price, stock, categoryId } = req.body;

    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // si viene nueva imagen
    if (req.file) {
      if (product.image) {
        const oldPath = path.join(process.cwd(), process.env.UPLOAD_DIR || "uploads", product.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      product.image = req.file.filename;
    }

    product.name = name ?? product.name;
    product.description = description ?? product.description;
    product.price = price ?? product.price;
    product.stock = stock ?? product.stock;
    product.categoryId = categoryId ?? product.categoryId;

    await product.save();

    return res.json({
      message: "Product updated",
      product
    });

  } catch (err) {
    console.error("updateProduct:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { Product } = getModels();
    const { id } = req.params;

    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // borrar imagen del servidor
    if (product.image) {
      const imgPath = path.join(process.cwd(), process.env.UPLOAD_DIR || "uploads", product.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await product.destroy();

    return res.json({ message: "Product deleted" });

  } catch (err) {
    console.error("deleteProduct:", err);
    return res.status(500).json({ message: "Server error" });
  }
}
