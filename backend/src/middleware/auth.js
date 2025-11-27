import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import { getModels } from "../models/index.js";

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

export async function verifyToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Malformed token" });

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = { id: decoded.id, role: decoded.role };

    return next();
  } catch (err) {
    console.error("verifyToken:", err);
    return res.status(401).json({ message: "Invalid token" });
  }
}

export function isAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  if (req.user.role !== "admin") return res.status(403).json({ message: "Requires admin role" });
  return next();
}
