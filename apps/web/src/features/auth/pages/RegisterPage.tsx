import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Role } from "@hirehub/types";
import { registerSchema, type RegisterFormValues } from "../schemas/auth.schema";
import { useRegister } from "../hooks/useAuth";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { AuthLayout } from "../components/AuthLayout";

export default function RegisterPage() {
  const { mutate, isPending, error } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: Role.CANDIDATE },
  });

  return (
    <AuthLayout
      title="Create account"
      subtitle="Join HireHub AI and accelerate your career"
    >
      <form
        onSubmit={handleSubmit((data) => mutate(data))}
        className="space-y-4"
      >
        <Input
          label="Full name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <Input
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <div>
          <label htmlFor="role" className="mb-1 block text-sm font-medium text-text">
            I am a
          </label>
          <select
            id="role"
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            {...register("role")}
          >
            <option value={Role.CANDIDATE}>Candidate</option>
            <option value={Role.RECRUITER}>Recruiter</option>
          </select>
        </div>

        {error && (
          <p className="text-sm text-red-600" role="alert">
            {(error as Error).message ?? "Registration failed"}
          </p>
        )}

        <Button type="submit" fullWidth loading={isPending}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-primary-600 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
