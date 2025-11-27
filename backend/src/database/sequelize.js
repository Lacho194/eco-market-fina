import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import { User } from "../models/User.js";
import { Category } from "../models/Category.js";
import { Product } from "../models/Product.js";

dotenv.config();

// 🔥 ESTA ES LA ÚNICA INSTANCIA VALIDA
export const sequelize = new Sequelize(
  process.env.DB_DATABASE,        // ecomarket
  process.env.DB_USER,            // root
  process.env.DB_PASSWORD,        // Lacho194
  {
    host: process.env.DB_HOST,    // localhost
    port: Number(process.env.DB_PORT) || 3306,
    dialect: "mariadb",
    logging: false,
  }
);

// 🔥 Inicializar DB + crear admin
export async function initDatabaseAndSeed() {
  try {
    await sequelize.authenticate();
    console.log("Conectado a MariaDB ✔");

    await sequelize.sync({ alter: true });
    console.log("Tablas sincronizadas ✔");

    // Crear admin por defecto
    const adminEmail = process.env.ADMIN_EMAIL || "admin@ecomarket.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

    const existingAdmin = await User.findOne({ where: { email: adminEmail } });

    if (!existingAdmin) {
      const hashed = await bcrypt.hash(adminPassword, 10);
      await User.create({
        name: "Administrador",
        email: adminEmail,
        password: hashed,
        role: "admin",
      });
      console.log("Admin creado:", adminEmail);
    } else {
      console.log("Admin ya existe:", adminEmail);
    }
  } catch (err) {
    console.error("❌ ERROR INICIANDO DB:", err);
    process.exit(1);
  }
}
