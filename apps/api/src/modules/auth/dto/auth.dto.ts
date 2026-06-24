import { z } from "zod";
import { Role } from "@prisma/client";

export const registerDto = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
  role: z.nativeEnum(Role).default(Role.CANDIDATE),
});

export const loginDto = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string().min(1),
});

export const verifyEmailDto = z.object({
  token: z.string().min(1),
});

export const forgotPasswordDto = z.object({
  email: z.string().email().toLowerCase(),
});

export const resetPasswordDto = z.object({
  token: z.string().min(1),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
});

export type RegisterInput = z.infer<typeof registerDto>;
export type LoginInput = z.infer<typeof loginDto>;
export type VerifyEmailInput = z.infer<typeof verifyEmailDto>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordDto>;
export type ResetPasswordInput = z.infer<typeof resetPasswordDto>;

export interface AuthTokensResponse {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: Role;
  };
}

export type AuthTokensWithRefresh = AuthTokensResponse & {
  refreshToken: string;
};
