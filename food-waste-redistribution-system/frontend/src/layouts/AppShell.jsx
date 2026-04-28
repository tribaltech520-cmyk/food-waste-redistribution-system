import { Bell, LogOut, Map, ShieldCheck, Sparkles, Truck } from "lucide-react";
import BrandMark from "../components/common/BrandMark.jsx";

const roleMeta = {
  donor: {
    title: "Donor Command Center",
    icon: Truck,
    description: "Turn surplus food into instant community impact.",
  },
  receiver: {
    title: "Receiver Mission Panel",
    icon: Map,
    description: "Discover nearby food and coordinate pickups in real time.",
  },
  admin: {
    title: "Admin Impact Console",
    icon: ShieldCheck,
    description: "Monitor the full redistribution network and system health.",
  },
};

function AppShell({ user, onLogout, children }) {
  const meta = roleMeta[user.role];
  const Icon = meta.icon;

  return (
    <div className="min-h-screen px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="glass-panel grain-overlay rounded-[2rem] p-5 shadow-glow">
          <div className="relative z-10 flex h-full flex-col gap-6">
            <BrandMark />
            <div className="rounded-4xl border border-white/10 bg-white/10 p-5">
              <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-br from-blush via-apricot to-mint p-3 text-ink">
                <Icon className="h-5 w-5" />
              </div>
              <p className="font-display text-2xl font-semibold text-white">{meta.title}</p>
              <p className="mt-2 text-sm leading-6 text-white/70">{meta.description}</p>
            </div>

            <div className="rounded-4xl border border-white/10 bg-[#1a1230]/80 p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-white/50">Logged in as</p>
              <p className="mt-3 font-display text-xl font-semibold text-white">{user.name}</p>
              <p className="mt-1 text-sm text-white/70">{user.organization || user.email}</p>
              <div className="mt-4 inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                {user.role}
              </div>
            </div>

            <div className="rounded-4xl border border-white/10 bg-gradient-to-br from-plum/30 to-lagoon/20 p-5">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-apricot" />
                <p className="font-semibold text-white">Mission reminder</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Every quick update here can translate into fewer meals wasted and faster support for
                local communities.
              </p>
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <header className="glass-panel rounded-[2rem] p-5 shadow-soft">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-white/60">Realtime platform</p>
                <h1 className="mt-2 font-display text-3xl font-semibold text-white md:text-4xl">
                  Food Waste Redistribution System
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/70">
                  <Bell className="h-4 w-4 text-apricot" />
                  Live updates enabled
                </div>
                <button
                  onClick={onLogout}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}

export default AppShell;
