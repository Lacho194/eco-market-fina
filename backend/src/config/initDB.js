import { sequelize } from "./database.js";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";

export async function initDatabaseAndSeed() {
  try {
    await sequelize.authenticate();
    console.log("Conectado a MariaDB");

    // ❌ NO USAR alter:true (causa errores en MariaDB)
    // await sequelize.sync({ alter: true });

    // ✅ OPCIÓN SEGURA
    await sequelize.sync({ force: false });
    console.log("Tablas sincronizadas correctamente");

    // Crear admin si no existe
    const adminEmail = "admin@ecomarket.com";
    const existing = await User.findOne({ where: { email: adminEmail } });

    if (!existing) {
      await User.create({
        name: "Administrador",
        email: adminEmail,
        password: await bcrypt.hash("admin123", 10),
        role: "admin",
      });

      console.log("Administrador creado ✔");
    } else {
      console.log("El administrador ya existe ✔");
    }

  } catch (err) {
    console.error("Error al iniciar DB:", err);
    process.exit(1);
  }
}
