import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineGlobeAlt,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
} from "react-icons/hi";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleForgot = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setResetToken("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://roamandrelish-backend.onrender.com/api/v1/auth/forgot-password",
        { email: trimmedEmail }
      );

      setMessage(
        res.data.message ||
          "If an account exists for this email, reset instructions will be sent."
      );

      // Development/testing only.
      // In production, deliver the reset token through email instead.
      if (res.data.resetToken) {
        setResetToken(res.data.resetToken);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 px-4 py-10">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 25, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -35, 20, 0],
            y: [0, 30, -20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl"
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.5)_100%)]" />
      </div>

      {/* Forgot password card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="rounded-3xl border border-white/20 bg-white/10 p-7 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-9">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/30"
          >
            <HiOutlineLockClosed className="h-9 w-9 text-white" />
          </motion.div>

          <div className="mb-7 text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Forgot Password?
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              No worries! Enter the email address associated with your account
              and we'll help you reset your password.
            </p>
          </div>

          <form onSubmit={handleForgot} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Email address
              </label>

              <div className="relative">
                <HiOutlineMail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setMessage("");
                    setResetToken("");
                  }}
                  className="w-full rounded-xl border border-white/20 bg-white/10 py-3.5 pl-12 pr-4 text-white outline-none transition duration-300 placeholder:text-slate-400 focus:border-orange-400 focus:bg-white/15 focus:ring-2 focus:ring-orange-400/30"
                  required
                />
              </div>
            </div>

            {/* Success message */}
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="flex items-start gap-2 rounded-xl border border-green-400/30 bg-green-500/10 p-3 text-sm leading-5 text-green-200"
              >
                <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <span>{message}</span>
              </motion.div>
            )}

            {/* Error message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200"
              >
                <HiOutlineExclamationCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-3.5 font-bold text-white shadow-lg shadow-orange-600/20 transition hover:from-orange-400 hover:to-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending instructions..." : "Send Reset Instructions"}

              {!loading && (
                <HiOutlineArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              )}
            </motion.button>

            {/* Development-only reset button */}
            {resetToken && (
              <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                type="button"
                onClick={() =>
                  navigate(
                    `/reset-password/${encodeURIComponent(resetToken)}`
                  )
                }
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-green-400/30 bg-green-500/10 py-3 font-semibold text-green-200 transition hover:bg-green-500/20"
              >
                Continue to Reset Password
                <HiOutlineArrowRight className="h-5 w-5" />
              </motion.button>
            )}
          </form>

          <div className="mt-7 border-t border-white/10 pt-6 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 transition hover:text-orange-300"
            >
              <HiOutlineArrowLeft className="h-4 w-4" />
              Back to Login
            </Link>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Roam & Relish
        </p>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
