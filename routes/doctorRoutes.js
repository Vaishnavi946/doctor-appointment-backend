import express from "express";
import { getAllDoctors, addDoctor } from "../controllers/doctorController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route
router.get("/", getAllDoctors);

// Protected route — only admin can add doctors
router.post("/", authMiddleware, addDoctor);

export default router;
