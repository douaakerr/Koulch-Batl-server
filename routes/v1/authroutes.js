import { Router } from "express";

import {
  register,
  login,
  logout,
  changePassword,
  forgotPassword,
  resetPassword,
} from "../../controllers/authController.js";

import { authCheck } from "../../middleware/authCheck.js";

const router = Router();

router.post("/register", register);

router.post("/login", login);

router.post("/logout", logout);

router.put("/change-password", authCheck, changePassword);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password/:token", resetPassword);

export default router;
