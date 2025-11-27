import express from "express";
import {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} from "../controllers/category.controller.js";

import { verifyToken, isAdmin } from "../middleware/auth.js";

const router = express.Router();

// public
router.get("/", getCategories);
router.get("/:id", getCategoryById);

// admin
router.post("/", verifyToken, isAdmin, createCategory);
router.put("/:id", verifyToken, isAdmin, updateCategory);
router.delete("/:id", verifyToken, isAdmin, deleteCategory);

export default router;
