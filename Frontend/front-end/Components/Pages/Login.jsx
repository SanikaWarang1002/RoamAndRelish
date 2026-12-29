import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineUser,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineGlobeAlt,
  HiOutlineArrowRight,
} from "react-icons/hi";
import bgImage from "../../src/assets/logo.png";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://roamandrelish-backend.onrender.com/api/v1/auth/login",
        {
          username: username.trim(),
          password,
        }
      );

      const { token, user } = res.data;

      if (!token || !user) {
        setError("Unexpected server response. Please try again.");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("user", JSON.stringify(user));

      navigate(user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      {/* Background image */}
      <div
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-30 blur-sm"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Background overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/80 to-orange-950/80" />

      {/* Decorative circles */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-[12%] h-32 w-32 rounded-full bg-orange-500/20 blur-3xl sm:h-48 sm:w-48"
      />

      <motion.div
        animate={{ y: [0, 25, 0], x: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[8%] right-[8%] h-40 w-40 rounded-full bg-sky-500/20 blur-3xl sm:h-56 sm:w-56"
      />

      {/* Login card */}
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="rounded-3xl border border-white/20 bg-white/[0.09] p-6 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-9">
          {/* Brand */}
          <div className="mb-7 text-center">
            <motion.div
              whileHover={{ rotate: 8, scale: 1.05 }}
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-orange-300 shadow-lg"
            >
              <HiOutlineGlobeAlt size={36} />
            </motion.div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">
              Welcome back
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Roam <span className="text-orange-400">&</span> Relish
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Sign in to revisit your travel stories and discover new adventures.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Error message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              >
                {error}
              </motion.div>
            )}

            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Username
              </label>

              <div className="flex items-center rounded-xl border border-white/15 bg-white/10 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
                <HiOutlineUser
                  className="ml-4 shrink-0 text-slate-400"
                  size={20}
                />

                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-slate-400"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-slate-200"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-orange-300 transition hover:text-orange-200"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="flex items-center rounded-xl border border-white/15 bg-white/10 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">
                <HiOutlineLockClosed
                  className="ml-4 shrink-0 text-slate-400"
                  size={20}
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-slate-400"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="mr-3 rounded-lg p-1.5 text-slate-400 transition hover:text-white"
                >
                  {showPassword ? (
                    <HiOutlineEyeOff size={20} />
                  ) : (
                    <HiOutlineEye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Login button */}
            <motion.button
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-3.5 font-bold text-white shadow-lg shadow-orange-950/30 transition hover:from-orange-400 hover:to-rose-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <HiOutlineArrowRight size={20} />
                </>
              )}
            </motion.button>
          </form>

          {/* Register link */}
          <div className="mt-7 border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-slate-300">
              New to Roam & Relish?
            </p>

            <Link
              to="/register"
              className="mt-3 inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-orange-400 hover:bg-white/10"
            >
              Create an account
            </Link>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          Your next adventure starts here ✨
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
