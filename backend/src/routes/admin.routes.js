import { Router } from "express";
import { checkAdmin } from "../controllers/admin.controller.js";

const router = Router();

router.get("/check-admin", checkAdmin);

export default router;
