
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
} from "lucide-react";

import { AuthShell } from "../components/AuthShell";

import {
  useAuth,
  getDefaultRouteForUser,
} from "../context/AuthContext";

export const LoginPage = () => {
  const { isAuthenticated, user, login } = useAuth();

  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Redirect authenticated users according to their role
  if (isAuthenticated && user) {
    return (
      <Navigate
        to={getDefaultRouteForUser(user)}
        replace
      />
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!identifier.trim() || !password) {
      setError("Please enter your email or username and password.");
      return;
    }

    setSubmitting(true);

    try {
      const loggedInUser = await login({
        identifier: identifier.trim(),
        password,
      });

      console.log("Logged in user:", loggedInUser);
console.log("Redirecting to:", getDefaultRouteForUser(loggedInUser));

      if (!loggedInUser) {
        throw new Error(
          "Login succeeded, but user information was not returned."
        );
      }

      // Redirect based on the authenticated user's role
      const dashboardPath = getDefaultRouteForUser(loggedInUser);

      navigate(dashboardPath, {
        replace: true,
      });
    } catch (err) {
      setError(
        err.message || "Invalid credentials. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2586a3]">
          Welcome Back
        </p>

        <h2 className="mt-1 text-2xl font-bold text-slate-800">
          Sign in to your account
        </h2>

        <p className="mt-1.5 text-sm text-slate-500">
          Enter your credentials to access your role dashboard.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-xs text-red-700"
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email or Username */}
        <div>
          <label
            htmlFor="login-identifier"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Email or Username
          </label>

          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="you@nettechindia.in"
              disabled={submitting}
              className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-[#2586a3] focus:ring-2 focus:ring-[#2586a3]/15 transition"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-slate-700"
            >
              Password
            </label>

            <Link
              to="/forgot-password"
              className="text-xs font-medium text-[#2586a3] hover:text-[#102f43] transition"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              disabled={submitting}
              className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-[#2586a3] focus:ring-2 focus:ring-[#2586a3]/15 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#2586a3] hover:bg-[#1e6f88] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition cursor-pointer"
        >
          <LogIn size={16} />

          <span>
            {submitting ? "Signing in..." : "Sign In"}
          </span>
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-400">
          Accounts are provisioned by Super Admin or HR. Contact your branch administrator if you need access.
        </p>
      </div>
    </AuthShell>
  );
};

export default LoginPage;
