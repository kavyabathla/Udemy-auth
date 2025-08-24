import express from "express";
import {
  signup,
  login,
  forgotPassword,
  resetPassword,
} from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// ✅ Unified dashboard route
router.get("/dashboard", authMiddleware(["user", "admin"]), (req, res) => {
  if (req.user.role === "admin") {
    return res.json({
      success: true,
      dashboard: "Admin Dashboard",
      role: "admin",
      name: req.user.name,
    });
  } else {
    return res.json({
      success: true,
      dashboard: "User Dashboard",
      role: "user",
      name: req.user.name,
    });
  }
});

export default router;
