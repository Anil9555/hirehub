import { apiClient } from "@/shared/lib/apiClient";
import type { AuthResponse, ApiResponse } from "@hirehub/types";
import type { LoginFormValues, RegisterFormValues } from "../schemas/auth.schema";

export async function loginRequest(data: LoginFormValues): Promise<AuthResponse> {
  const response = await apiClient.post<ApiResponse<AuthResponse>>(
    "/auth/login",
    data,
  );
  return response.data.data!;
}

export async function registerRequest(
  data: Omit<RegisterFormValues, "confirmPassword">,
): Promise<AuthResponse> {
  const response = await apiClient.post<ApiResponse<AuthResponse>>(
    "/auth/register",
    data,
  );
  return response.data.data!;
}

export async function logoutRequest(): Promise<void> {
  await apiClient.post("/auth/logout");
}
