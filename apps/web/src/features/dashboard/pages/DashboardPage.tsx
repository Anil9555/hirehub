import { useAuthStore } from "@/app/store/authStore";
import { Role } from "@hirehub/types";
import { useLogout } from "@/features/auth/hooks/useAuth";
import { Button } from "@/shared/components/ui/Button";

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { mutate: logout } = useLogout();

  const roleLabel: Record<Role, string> = {
    [Role.CANDIDATE]: "Candidate Dashboard",
    [Role.RECRUITER]: "Recruiter Dashboard",
    [Role.ADMIN]: "Admin Dashboard",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">
            {user ? roleLabel[user.role] : "Dashboard"}
          </h1>
          <p className="mt-1 text-text-muted">
            Welcome back, {user?.name}. Role-specific features coming soon.
          </p>
        </div>
        <Button variant="ghost" onClick={() => logout()}>
          Logout
        </Button>
      </div>
    </div>
  );
}
