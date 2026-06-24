import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/app/store/authStore";
import { loginRequest, registerRequest, logoutRequest } from "../api/authApi";
import type { LoginFormValues, RegisterFormValues } from "../schemas/auth.schema";

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginFormValues) => loginRequest(data),
    onSuccess: (result) => {
      setAuth(result.accessToken, result.user);
      navigate("/dashboard");
    },
  });
}

export function useRegister() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterFormValues) => {
      const { confirmPassword: _, ...payload } = data;
      return registerRequest(payload);
    },
    onSuccess: (result) => {
      setAuth(result.accessToken, result.user);
      navigate("/dashboard");
    },
  });
}

export function useLogout() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logoutRequest,
    onSettled: () => {
      logout();
      navigate("/login");
    },
  });
}
