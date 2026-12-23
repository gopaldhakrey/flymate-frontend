import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Plane } from "lucide-react";

import {
  registerSchema,
  type RegisterFormData,
} from "./schemas/auth.schema";
import { useRegister } from "./hooks/useAuth";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    registerMutation.reset();

    try {
      await registerMutation.mutateAsync({
        fullName: data.fullName.trim(),
        email: data.email.trim(),
        ...(data.phone?.trim() ? { phone: data.phone.trim() } : {}),
        password: data.password,
      });
    } catch {
      // Error is displayed below the form.
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f7fa] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17365d] text-white">
              <Plane size={21} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#17365d]">
              FlyMate
            </span>
          </Link>

          <h1 className="mt-7 text-2xl font-semibold text-slate-900">
            Create your account
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Join FlyMate and connect with fellow airport travellers.
          </p>
        </div>

        {registerMutation.isSuccess ? (
          <div className="space-y-5">
            <div
              role="status"
              className="rounded-lg border border-green-200 bg-green-50 px-4 py-4 text-sm text-green-800"
            >
              Your FlyMate account has been created successfully.
              You can now sign in with your credentials.
            </div>

            <Link
              to="/login"
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[#17365d] px-4 text-sm font-semibold !text-white transition hover:bg-[#224b78]"
            >
              Continue to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Full name
              </label>

              <input
                id="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                {...register("fullName")}
                className="h-12 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-[#315f91] focus:ring-2 focus:ring-blue-100"
              />

              {errors.fullName && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>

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
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Mobile number <span className="font-normal text-slate-400">(optional)</span>
              </label>

              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Enter your mobile number"
                {...register("phone")}
                className="h-12 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-[#315f91] focus:ring-2 focus:ring-blue-100"
              />

              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.phone.message}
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
                  autoComplete="new-password"
                  placeholder="Create a password"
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

              <p className="mt-1.5 text-xs text-slate-400">
                Use at least 8 characters.
              </p>
            </div>

            {registerMutation.isError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
              >
                Registration failed. This email may already be registered,
                or the server could not process your request. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={registerMutation.isPending}
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[#17365d] px-4 text-sm font-semibold !text-white transition hover:bg-[#224b78] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {registerMutation.isPending
                ? "Creating account..."
                : "Create account"}
            </button>
          </form>
        )}

        {!registerMutation.isSuccess && (
          <p className="mt-7 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#245786] hover:underline"
            >
              Sign in
            </Link>
          </p>
        )}
      </section>
    </main>
  );
}
