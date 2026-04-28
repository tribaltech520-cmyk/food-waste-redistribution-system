import { motion } from "framer-motion";
import { ArrowLeft, UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import BrandMark from "../components/common/BrandMark.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { locationMap, locationPresets } from "../data/locationPresets.js";

const initialForm = {
  name: "",
  email: "",
  password: "",
  role: "donor",
  organization: "",
  phone: "",
  locationId: "indiranagar",
};

function SignupPage() {
  const navigate = useNavigate();
  const { signup, isAuthenticated } = useAuth();
  const [form, setForm] = useState(initialForm);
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
      await signup({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        organization: form.organization,
        phone: form.phone,
        location: locationMap[form.locationId],
      });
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
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl gap-6 lg:grid-cols-[0.88fr_1.12fr]">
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
              Join the movement that makes surplus food visible.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/80">
              Pick a role, choose a neighborhood, and start collaborating across donors,
              receivers, and admins through one shared platform.
            </p>
          </div>
          <div className="mt-10 grid gap-4">
            {[
              "Donors can publish food listings and mark pickups complete.",
              "Receivers discover nearby meals, request them, and track status.",
              "Admins monitor adoption, rescues, and network momentum.",
            ].map((point) => (
              <div key={point} className="rounded-3xl border border-white/10 bg-white/10 p-4 text-sm leading-7 text-white/75">
                {point}
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-[2.4rem] p-8 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-white/60">Create account</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                Set up your role
              </h2>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-lagoon via-mint to-apricot p-3 text-ink">
              <UserPlus className="h-5 w-5" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm text-white/75">Full name</span>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-lagoon/60"
              />
            </label>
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
                minLength="6"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-mint/60"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm text-white/75">Role</span>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-[#241944] px-4 py-3 text-white outline-none"
              >
                <option value="donor">Donor</option>
                <option value="receiver">Receiver</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm text-white/75">Organization</span>
              <input
                name="organization"
                value={form.organization}
                onChange={handleChange}
                placeholder="Restaurant, NGO, event team..."
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-apricot/60"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm text-white/75">Phone</span>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-apricot/60"
              />
            </label>
            <label className="space-y-2 md:col-span-2">
              <span className="text-sm text-white/75">Home location</span>
              <select
                name="locationId"
                value={form.locationId}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-[#241944] px-4 py-3 text-white outline-none"
              >
                {locationPresets.map((location) => (
                  <option key={location.id} value={location.id}>
                    {location.label}
                  </option>
                ))}
              </select>
            </label>

            {error ? (
              <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100 md:col-span-2">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-blush via-apricot to-mint px-5 py-3 font-semibold text-ink transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 md:col-span-2"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-sm text-white/70">
            Already have access?{" "}
            <Link to="/login" className="font-semibold text-apricot">
              Log in
            </Link>
            .
          </p>
        </section>
      </div>
    </motion.main>
  );
}

export default SignupPage;
