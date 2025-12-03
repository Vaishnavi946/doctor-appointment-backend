import express from "express";
import {
  bookAppointment,
  getUserAppointments,
} from "../controllers/appointmentController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, bookAppointment);
router.get("/", authMiddleware, getUserAppointments);

export default router;
