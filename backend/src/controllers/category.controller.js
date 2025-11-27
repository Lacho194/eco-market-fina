import { getModels } from "../models/index.js";

export async function getCategories(req, res) {
  try {
    const { Category } = getModels();
    const categories = await Category.findAll();
    return res.json(categories);
  } catch (err) {
    console.error("getCategories:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function getCategoryById(req, res) {
  try {
    const { Category, Product } = getModels();
    const { id } = req.params;
    const category = await Category.findByPk(id, { include: [{ model: Product, as: "products" }] });
    if (!category) return res.status(404).json({ message: "Category not found" });
    return res.json(category);
  } catch (err) {
    console.error("getCategoryById:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function createCategory(req, res) {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: "name required" });
    const { Category } = getModels();
    const cat = await Category.create({ name, description });
    return res.status(201).json({ message: "Category created", category: cat });
  } catch (err) {
    console.error("createCategory:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function updateCategory(req, res) {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const { Category } = getModels();
    const cat = await Category.findByPk(id);
    if (!cat) return res.status(404).json({ message: "Category not found" });
    cat.name = name ?? cat.name;
    cat.description = description ?? cat.description;
    await cat.save();
    return res.json({ message: "Category updated", category: cat });
  } catch (err) {
    console.error("updateCategory:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function deleteCategory(req, res) {
  try {
    const { id } = req.params;
    const { Category } = getModels();
    const cat = await Category.findByPk(id);
    if (!cat) return res.status(404).json({ message: "Category not found" });
    await cat.destroy();
    return res.json({ message: "Category deleted" });
  } catch (err) {
    console.error("deleteCategory:", err);
    return res.status(500).json({ message: "Server error" });
  }
}
