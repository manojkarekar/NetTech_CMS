import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft, CheckCircle2, Mail, Send } from "lucide-react";
import { forgotPasswordRequest } from "../api/authApi";
import { AuthShell } from "../components/AuthShell";

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await forgotPasswordRequest({ email: email.trim() });
      setSuccessMessage(
        data?.detail ||
          "If an account with that email exists, a password reset link has been sent."
      );
    } catch (err) {
      setError(err.message || "Unable to send reset link. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <div className="mb-7">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#2586a3] transition mb-4"
        >
          <ArrowLeft size={14} />
          <span>Back to sign in</span>
        </Link>

        <h2 className="text-2xl font-bold text-slate-800">Forgot password?</h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Enter your registered email address (for any role) and we will send you a password reset link.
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

      {successMessage && (
        <div
          role="status"
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs text-emerald-800"
        >
          <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="forgot-email"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Registered Email Address
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id="forgot-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@nettechindia.in"
              className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-[#2586a3] focus:ring-2 focus:ring-[#2586a3]/15 transition"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#2586a3] hover:bg-[#1e6f88] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition cursor-pointer"
        >
          <Send size={15} />
          <span>{submitting ? "Sending link..." : "Send Reset Link"}</span>
        </button>
      </form>
    </AuthShell>
  );
};

export default ForgotPasswordPage;
