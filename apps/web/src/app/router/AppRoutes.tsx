import { lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";
import { LazyPage } from "@/shared/components/ui/PageLoader";
import { Role } from "@hirehub/types";

const HomePage = lazy(() => import("@/features/home/pages/HomePage"));
const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/features/auth/pages/RegisterPage"));
const JobsPage = lazy(() => import("@/features/jobs/pages/JobsPage"));
const DashboardPage = lazy(
  () => import("@/features/dashboard/pages/DashboardPage"),
);
const NotFoundPage = lazy(() => import("@/shared/pages/NotFoundPage"));

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <LazyPage>
            <HomePage />
          </LazyPage>
        }
      />
      <Route
        path="/login"
        element={
          <LazyPage>
            <LoginPage />
          </LazyPage>
        }
      />
      <Route
        path="/register"
        element={
          <LazyPage>
            <RegisterPage />
          </LazyPage>
        }
      />
      <Route
        path="/jobs"
        element={
          <LazyPage>
            <JobsPage />
          </LazyPage>
        }
      />
      <Route
        path="/dashboard"
        element={
          <LazyPage>
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          </LazyPage>
        }
      />
      <Route
        path="/recruiter/*"
        element={
          <LazyPage>
            <ProtectedRoute allowedRoles={[Role.RECRUITER, Role.ADMIN]}>
              <DashboardPage />
            </ProtectedRoute>
          </LazyPage>
        }
      />
      <Route
        path="/admin/*"
        element={
          <LazyPage>
            <ProtectedRoute allowedRoles={[Role.ADMIN]}>
              <DashboardPage />
            </ProtectedRoute>
          </LazyPage>
        }
      />
      <Route
        path="*"
        element={
          <LazyPage>
            <NotFoundPage />
          </LazyPage>
        }
      />
    </Routes>
  );
}
