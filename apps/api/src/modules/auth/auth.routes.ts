import { Router } from "express";
import { authController } from "./auth.controller.js";
import { validate } from "../../shared/middleware/validate.middleware.js";
import { authenticate } from "../../shared/middleware/auth.middleware.js";
import { asyncHandler } from "../../shared/middleware/asyncHandler.js";
import {
  registerDto,
  loginDto,
  verifyEmailDto,
  forgotPasswordDto,
  resetPasswordDto,
} from "./dto/auth.dto.js";

const router = Router();

router.post("/register", validate(registerDto), asyncHandler(authController.register));
router.post("/login", validate(loginDto), asyncHandler(authController.login));
router.post("/verify-email", validate(verifyEmailDto), asyncHandler(authController.verifyEmail));
router.post("/forgot-password", validate(forgotPasswordDto), asyncHandler(authController.forgotPassword));
router.post("/reset-password", validate(resetPasswordDto), asyncHandler(authController.resetPassword));
router.post("/refresh", asyncHandler(authController.refresh));
router.post("/logout", asyncHandler(authController.logout));
router.get("/me", authenticate, asyncHandler(authController.me));

export default router;
