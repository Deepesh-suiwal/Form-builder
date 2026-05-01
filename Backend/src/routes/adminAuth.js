import express from "express";
import { checkAdminToken, loginAdmin, setupFirstAdmin } from "../controller/adminAuth.js";

const router = express.Router();

router.post("/register", setupFirstAdmin);
router.post("/login", loginAdmin);
router.get("/check-token", checkAdminToken);

export default router;
