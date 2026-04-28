const statusStyles = {
  available: "bg-emerald-400/20 text-emerald-200 border-emerald-300/30",
  requested: "bg-amber-400/20 text-amber-100 border-amber-300/30",
  reserved: "bg-sky-400/20 text-sky-100 border-sky-300/30",
  "picked-up": "bg-fuchsia-400/20 text-fuchsia-100 border-fuchsia-300/30",
  expired: "bg-white/10 text-white/70 border-white/10",
  pending: "bg-amber-400/20 text-amber-100 border-amber-300/30",
  approved: "bg-emerald-400/20 text-emerald-100 border-emerald-300/30",
  rejected: "bg-rose-400/20 text-rose-100 border-rose-300/30",
  completed: "bg-violet-400/20 text-violet-100 border-violet-300/30",
  listing: "bg-lagoon/20 text-sky-100 border-sky-300/30",
  request: "bg-apricot/20 text-amber-100 border-amber-300/30",
  status: "bg-plum/20 text-violet-100 border-violet-300/30",
  impact: "bg-mint/20 text-emerald-100 border-emerald-300/30",
  info: "bg-white/10 text-white/80 border-white/10",
};

function StatusBadge({ value }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize tracking-wide ${
        statusStyles[value] || "bg-white/10 text-white/80 border-white/10"
      }`}
    >
      {String(value).replace("-", " ")}
    </span>
  );
}

export default StatusBadge;
