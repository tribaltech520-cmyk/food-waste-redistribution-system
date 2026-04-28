import { motion } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  HeartHandshake,
  MapPinned,
  Sparkles,
  TimerReset,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "react-router-dom";
import BrandMark from "../components/common/BrandMark.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import ImpactMap from "../components/map/ImpactMap.jsx";
import { locationPresets } from "../data/locationPresets.js";

const previewListings = [
  {
    id: "hero-1",
    foodName: "Fresh wrap boxes",
    quantity: 35,
    donorOrganization: "Harvest Hub",
    location: locationPresets[0],
    expiryTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    status: "available",
  },
  {
    id: "hero-2",
    foodName: "Event buffet portions",
    quantity: 60,
    donorOrganization: "Sunset Pavilion",
    location: locationPresets[1],
    expiryTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    status: "requested",
  },
  {
    id: "hero-3",
    foodName: "Bakery snack packs",
    quantity: 24,
    donorOrganization: "Warm Crumb Studio",
    location: locationPresets[2],
    expiryTime: new Date(Date.now() + 90 * 60 * 1000).toISOString(),
    status: "reserved",
  },
];

const featureCards = [
  {
    icon: UtensilsCrossed,
    title: "Instant food listings",
    description: "Restaurants and event teams can publish surplus meals in seconds.",
  },
  {
    icon: MapPinned,
    title: "Nearby matching",
    description: "Receivers discover what is available around them with map-first visibility.",
  },
  {
    icon: BellRing,
    title: "Realtime notifications",
    description: "New food alerts and pickup status updates land the moment they happen.",
  },
  {
    icon: HeartHandshake,
    title: "Visible impact",
    description: "Admins track saved meals, network growth, and rescue momentum at a glance.",
  },
];

function LandingPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="glass-panel rounded-[2rem] px-6 py-5 shadow-glow">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <BrandMark />
            <nav className="flex flex-wrap items-center gap-3 text-sm text-white/70">
              <a href="#features" className="transition hover:text-white">
                Features
              </a>
              <a href="#impact" className="transition hover:text-white">
                Impact
              </a>
              <Link
                to="/login"
                className="rounded-full border border-white/10 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-gradient-to-r from-blush via-apricot to-mint px-4 py-2 font-semibold text-ink shadow-glow transition hover:scale-[1.02]"
              >
                Launch Dashboard
              </Link>
            </nav>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel overflow-hidden rounded-[2.4rem] bg-hero-radial p-8 shadow-glow md:p-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/80">
                <Sparkles className="h-4 w-4 text-apricot" />
                Social impact startup MVP
              </div>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
                Rescue surplus food with a platform built for speed, trust, and joyful impact.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/80 md:text-lg">
                Food Waste Redistribution System connects restaurants, event organizers, NGOs, and
                individuals in realtime so good food reaches people instead of landfills.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink transition hover:scale-[1.02]"
                >
                  Start Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Demo
                </Link>
              </div>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                ["4.2K+", "Meals rescued this month"],
                ["320+", "Receivers active nearby"],
                ["90 sec", "Average listing to request time"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-4xl border border-white/10 bg-white/10 p-5">
                  <p className="font-display text-3xl font-semibold text-white">{value}</p>
                  <p className="mt-2 text-sm text-white/70">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="glass-panel rounded-[2.4rem] p-6 shadow-soft">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-white/60">Live rescue flow</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                    From surplus to support
                  </h2>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-lagoon to-mint p-3 text-ink">
                  <TimerReset className="h-5 w-5" />
                </div>
              </div>
              <div className="space-y-3">
                {[
                  "Donor posts available meals and pickup window.",
                  "Nearby receivers get alerted in realtime with distance context.",
                  "Pickup requests are approved, tracked, and closed with status updates.",
                ].map((step, index) => (
                  <div key={step} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                      Step 0{index + 1}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/75">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-[2.4rem] p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-white/60">Why it stands out</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {[
                  "Map-first discovery",
                  "Role-based dashboards",
                  "Realtime alerts",
                  "Hackathon-friendly MVP",
                ].map((item) => (
                  <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="font-medium text-white">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-6">
          <SectionHeading
            badge="Platform highlights"
            title="A bright, modern experience for every role"
            description="Designed to feel like a startup product, with tactile cards, vibrant gradients, and a workflow teams can understand immediately during demos."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featureCards.map((feature) => (
              <motion.div
                key={feature.title}
                whileHover={{ y: -8 }}
                className="glass-panel rounded-4xl p-6 shadow-soft"
              >
                <div className="inline-flex rounded-2xl bg-gradient-to-br from-blush via-apricot to-mint p-3 text-ink">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="impact" className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-panel rounded-[2.4rem] p-6 shadow-soft">
            <SectionHeading
              badge="Map intelligence"
              title="See rescue opportunities geographically"
              description="Receivers can evaluate travel distance instantly, while admins get a bird's-eye view of activity clusters."
            />
            <div className="mt-6">
              <ImpactMap listings={previewListings} viewerLocation={locationPresets[1]} />
            </div>
          </div>
          <div className="grid gap-6">
            <div className="glass-panel rounded-[2.4rem] p-6 shadow-soft">
              <SectionHeading
                badge="Impact narrative"
                title="Built for the Google Solution Challenge spotlight"
                description="The product combines social good, realtime systems, geospatial UX, and dashboard storytelling in one polished demo."
              />
              <div className="mt-6 space-y-4">
                {[
                  "A landing page that immediately sells the mission and product maturity.",
                  "Role-aware interfaces that make the user journey obvious during judging.",
                  "Backend APIs, schemas, and setup docs that keep the MVP extensible after the hackathon.",
                ].map((point) => (
                  <div key={point} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/75">
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-panel rounded-[2.4rem] bg-gradient-to-r from-blush/30 via-plum/25 to-lagoon/25 p-7 shadow-glow">
              <p className="font-display text-3xl font-semibold text-white">
                Ready to pitch, customize, and ship.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/75">
                Use the included demo accounts, publish new listings live, and show the full
                donor-to-receiver workflow in a single run-through.
              </p>
              <Link
                to="/signup"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-ink transition hover:scale-[1.02]"
              >
                Open the app
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </motion.main>
  );
}

export default LandingPage;
