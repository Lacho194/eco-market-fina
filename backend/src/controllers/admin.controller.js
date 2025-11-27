import { getModels } from "../models/index.js";

export async function checkAdmin(req, res) {
  try {
    const { User } = getModels();

    const adminExists = await User.findOne({
      where: { role: "admin" }
    });

    res.json({ exists: !!adminExists });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error checking admin" });
  }
}
