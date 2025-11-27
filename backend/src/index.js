import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import app from "./app.js";
import { sequelize } from "./config/db.js";
import { initModels } from "./models/index.js";

const PORT = process.env.PORT || 4000;
const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";

// ensure uploads dir exists
if (!fs.existsSync(UPLOAD_DIR))
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });

async function start() {
  try {
    await sequelize.authenticate();
    console.log("DB connected");

    initModels();

    await sequelize.sync({ alter: true });
    console.log("DB synced");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Unable to start server:", err);
    process.exit(1);
  }
}

start();
