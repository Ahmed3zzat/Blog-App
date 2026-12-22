import { Router } from "express";
import { validation } from "../../middleware/validation.middleware.js";
import { loginSchema, otpSchema, registerSchema } from "./auth.validation.js";
import AuthService from "./auth.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const router = Router();

// Register
router.post(
  "/send-otp",
  validation(otpSchema),
  asyncHandler(AuthService.sendOTP),
);

// Register
router.post(
  "/register",
  validation(registerSchema),
  asyncHandler(AuthService.register),
);

router.post("/login", validation(loginSchema), asyncHandler(AuthService.login));

export default router;
