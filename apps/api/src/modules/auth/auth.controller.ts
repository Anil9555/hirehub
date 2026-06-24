import type { Request, Response } from "express";
import { authService } from "./auth.service.js";
import { sendSuccess } from "../../shared/utils/response.util.js";

export class AuthController {
  constructor(private readonly service = authService) {}

  register = async (req: Request, res: Response): Promise<void> => {
    const { refreshToken, ...result } = await this.service.register(req.body);
    this.setRefreshCookie(res, refreshToken);
    sendSuccess(res, result, "Registration successful", 201);
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const { refreshToken, ...result } = await this.service.login(req.body);
    this.setRefreshCookie(res, refreshToken);
    sendSuccess(res, result, "Login successful");
  };

  verifyEmail = async (req: Request, res: Response): Promise<void> => {
    await this.service.verifyEmail(req.body);
    sendSuccess(res, null, "Email verified successfully");
  };

  forgotPassword = async (req: Request, res: Response): Promise<void> => {
    await this.service.requestPasswordReset(req.body);
    sendSuccess(res, null, "Password reset instructions sent if the email exists");
  };

  resetPassword = async (req: Request, res: Response): Promise<void> => {
    await this.service.resetPassword(req.body);
    sendSuccess(res, null, "Password reset successfully");
  };

  refresh = async (req: Request, res: Response): Promise<void> => {
    const token = req.cookies?.refreshToken as string | undefined;
    const { refreshToken, ...result } = await this.service.refresh(token ?? "");
    this.setRefreshCookie(res, refreshToken);
    sendSuccess(res, result, "Token refreshed");
  };

  private setRefreshCookie(res: Response, refreshToken: string): void {
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }

  logout = async (req: Request, res: Response): Promise<void> => {
    const token = req.cookies?.refreshToken as string | undefined;
    if (token) await this.service.logout(token);
    res.clearCookie("refreshToken");
    sendSuccess(res, null, "Logged out");
  };

  me = async (req: Request, res: Response): Promise<void> => {
    const user = await this.service.getMe(req.user!.sub);
    sendSuccess(res, user);
  };
}

export const authController = new AuthController();
