import { randomBytes } from "crypto";
import { Role, User } from "@prisma/client";
import { authRepository } from "./auth.repository.js";
import type {
  RegisterInput,
  LoginInput,
  AuthTokensWithRefresh,
  VerifyEmailInput,
  ForgotPasswordInput,
  ResetPasswordInput,
} from "./dto/auth.dto.js";
import { hashPassword, comparePassword } from "../../shared/utils/password.util.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../shared/utils/jwt.util.js";
import {
  ConflictError,
  UnauthorizedError,
  NotFoundError,
} from "../../shared/errors/AppError.js";
import { prisma } from "../../config/database.js";
import { env } from "../../config/env.js";
import { sendEmail } from "../../shared/utils/email.util.js";

function createToken(): string {
  return randomBytes(24).toString("hex");
}

function buildEmailUrl(path: string, token: string) {
  return `${env.APP_URL}${path}?token=${encodeURIComponent(token)}`;
}

export class AuthService {
  constructor(private readonly repo = authRepository) {}

  async register(input: RegisterInput): Promise<AuthTokensWithRefresh> {
    const existing = await this.repo.findByEmail(input.email);
    if (existing) {
      throw new ConflictError("Email already registered");
    }

    if (input.role === Role.ADMIN) {
      throw new UnauthorizedError("Cannot self-register as admin");
    }

    const passwordHash = await hashPassword(input.password);
    const emailVerificationToken = createToken();

    const user = await this.repo.create({
      name: input.name,
      email: input.email,
      passwordHash,
      role: input.role,
      emailVerificationToken,
    });

    if (user.role === Role.CANDIDATE) {
      await prisma.candidateProfile.create({
        data: { userId: user.id },
      });
    }

    await sendEmail(
      user.email,
      "Verify your HireHub AI account",
      `Please verify your account by visiting: ${buildEmailUrl("/verify-email", emailVerificationToken)}`,
    );

    return this.issueTokens(user);
  }

  async login(input: LoginInput): Promise<AuthTokensWithRefresh> {
    const user = await this.repo.findByEmail(input.email);
    if (!user) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const valid = await comparePassword(input.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedError("Invalid email or password");
    }

    if (!user.emailVerified) {
      throw new UnauthorizedError("Email verification required");
    }

    return this.issueTokens({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  }

  async verifyEmail(input: VerifyEmailInput): Promise<void> {
    const user = await this.repo.findByVerificationToken(input.token);
    if (!user) {
      throw new NotFoundError("Invalid verification token");
    }

    await this.repo.updateUser(user.id, {
      emailVerified: true,
      emailVerificationToken: null,
    } as Partial<User>);
  }

  async requestPasswordReset(input: ForgotPasswordInput): Promise<void> {
    const user = await this.repo.findByEmail(input.email);
    if (!user) {
      return;
    }

    const token = createToken();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await this.repo.updateUser(user.id, {
      passwordResetToken: token,
      passwordResetExpires: expiresAt,
    } as Partial<User>);

    await sendEmail(
      user.email,
      "Reset your HireHub AI password",
      `Reset your password by visiting: ${buildEmailUrl("/reset-password", token)}`,
    );
  }

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    const user = await this.repo.findByPasswordResetToken(input.token);
    if (!user) {
      throw new NotFoundError("Invalid or expired reset token");
    }

    const passwordHash = await hashPassword(input.password);
    await this.repo.updateUser(user.id, {
      passwordHash,
      passwordResetToken: null,
      passwordResetExpires: null,
      emailVerified: true,
    } as Partial<User>);
  }

  async refresh(refreshToken: string): Promise<AuthTokensWithRefresh> {
    const payload = verifyRefreshToken(refreshToken);
    const stored = await this.repo.findRefreshToken(refreshToken);

    if (!stored || stored.expiresAt < new Date()) {
      throw new UnauthorizedError("Invalid refresh token");
    }

    const user = await this.repo.findById(payload.sub);
    if (!user) {
      throw new UnauthorizedError("User not found");
    }

    await this.repo.deleteRefreshToken(refreshToken);
    return this.issueTokens(user);
  }

  async logout(refreshToken: string): Promise<void> {
    await this.repo.deleteRefreshToken(refreshToken);
  }

  async getMe(userId: string) {
    const user = await this.repo.findById(userId);
    if (!user) {
      throw new UnauthorizedError("User not found");
    }
    return user;
  }

  private async issueTokens(user: {
    id: string;
    name: string;
    email: string;
    role: Role;
  }): Promise<AuthTokensWithRefresh> {
    const accessToken = signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshToken = signRefreshToken({ sub: user.id });
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await this.repo.saveRefreshToken(user.id, refreshToken, expiresAt);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}

export const authService = new AuthService();
