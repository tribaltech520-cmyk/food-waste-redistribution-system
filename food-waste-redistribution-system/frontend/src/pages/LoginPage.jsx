import { motion } from "framer-motion";
import { ArrowLeft, KeyRound, MapPin, Zap } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import BrandMark from "../components/common/BrandMark.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const demoAccounts = [
  {
    role: "Donor",
    email: "donor@foodloop.app",
    password: "foodhero123",
    detail: "Manage surplus meals from Spice Route Kitchen.",
  },
  {
    role: "Receiver",
    email: "receiver@foodloop.app",
    password: "foodhero123",
    detail: "Claim nearby food as Hope Hands NGO.",
  },
  {
    role: "Admin",
    email: "admin@foodloop.app",
    password: "foodhero123",
    detail: "Review cross-platform rescue metrics.",
  },
];

function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [form, setForm] = useState({
    email: "donor@foodloop.app",
    password: "foodhero123",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(form);
      navigate("/dashboard");
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <section className="glass-panel rounded-[2.4rem] bg-hero-radial p-8 shadow-glow">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to landing page
          </Link>
          <div className="mt-8">
            <BrandMark />
            <h1 className="mt-8 font-display text-4xl font-semibold text-white md:text-5xl">
              Step into the live food rescue network.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/80">
              Use the seeded demo accounts or sign up a new role to explore the donor, receiver,
              and admin journeys.
            </p>
          </div>
          <div className="mt-10 space-y-4">
            {[
              ["Realtime alerts", "Socket-powered updates for listings and requests."],
              ["Map visibility", "See nearby food with location-aware discovery."],
              ["Startup-grade UI", "Vibrant dashboards built to impress at demo time."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/10 p-4">
                <p className="font-semibold text-white">{title}</p>
                <p className="mt-2 text-sm text-white/70">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-[2.4rem] p-8 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-white/60">Login</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-white">Welcome back</h2>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-apricot via-blush to-plum p-3 text-white">
              <KeyRound className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            {demoAccounts.map((account) => (
              <button
                key={account.role}
                onClick={() => setForm({ email: account.email, password: account.password })}
                className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left transition hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">{account.role} demo</p>
                    <p className="mt-1 text-sm text-white/70">{account.detail}</p>
                  </div>
                  <Zap className="h-4 w-4 text-apricot" />
                </div>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="space-y-2">
              <span className="text-sm text-white/75">Email</span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-lagoon/60"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm text-white/75">Password</span>
              <input
                required
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-mint/60"
              />
            </label>
            {error ? (
              <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100">
                {error}
              </div>
            ) : null}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blush via-apricot to-mint px-5 py-3 font-semibold text-ink transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Open Dashboard"}
            </button>
          </form>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-sm text-white/70">
              <MapPin className="h-4 w-4 text-mint" />
              Default demo mode uses Bengaluru-based seeded data for map and distance previews.
            </div>
          </div>

          <p className="mt-6 text-sm text-white/70">
            Need a fresh account?{" "}
            <Link to="/signup" className="font-semibold text-apricot">
              Create one here
            </Link>
            .
          </p>
        </section>
      </div>
    </motion.main>
  );
}

export default LoginPage;
