import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import { getModels } from "../models/index.js";

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

export async function registerUser(req, res) {
  try {
    const { name: nameBody, email, password, role } = req.body;
    const name = nameBody ?? req.body.nombre;

    if (!name || !email || !password)
      return res.status(400).json({ message: "name, email and password required" });

    const { User } = getModels();

    // Verificar si ya existe un admin
    const adminExists = await User.findOne({ where: { role: "admin" } });

    // Si NO existe admin → permitir crear admin
    // Si YA existe admin → obligar rol "user"
    let finalRole = "user";

    if (!adminExists) {
      // primer administrador permitido
      finalRole = role === "admin" ? "admin" : "user";
    }

    // verificar email único
    const existing = await User.findOne({ where: { email } });
    if (existing)
      return res.status(400).json({ message: "Email already registered" });

    // Encriptar clave
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: finalRole
    });

    // Token JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      message: "User created",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    console.error("registerUser:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
}


export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    const { User } = getModels();
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });

    return res.json({
      message: "Login successful",
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error("loginUser:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
}
