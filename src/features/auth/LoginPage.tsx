import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Plane } from "lucide-react";

import { loginSchema, type LoginFormData } from "./schemas/auth.schema";
import { useLogin } from "./hooks/useAuth";
import { useAuth } from "./context/AuthContext";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    loginMutation.reset();

    try {
      const response = await loginMutation.mutateAsync({
        email: data.email,
        password: data.password,
      });

      login(response);
      navigate("/dashboard", { replace: true });
    } catch {
      // Error is displayed below the form.
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f7fa] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="mb-8">
          <Link to="/" className="mb-8 inline-flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17365d] text-white">
              <Plane size={21} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#17365d]">
              FlyMate
            </span>
          </Link>

          <h1 className="mt-7 text-2xl font-semibold text-slate-900">
            Welcome back
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Sign in to connect with fellow airport travellers.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...register("email")}
              className="h-12 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-[#315f91] focus:ring-2 focus:ring-blue-100"
            />

            {errors.email && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                {...register("password")}
                className="h-12 w-full rounded-lg border border-slate-300 px-3 pr-12 text-sm outline-none transition focus:border-[#315f91] focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-slate-800"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1.5 text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {loginMutation.isError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              Invalid email or password. Please try again.
            </div>
          )}

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="flex h-12 w-full items-center justify-center rounded-lg bg-[#17365d] px-4 text-sm font-semibold text-white transition hover:bg-[#224b78] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loginMutation.isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-600">
          New to FlyMate?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#245786] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}
