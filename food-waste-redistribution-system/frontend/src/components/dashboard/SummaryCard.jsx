import { motion } from "framer-motion";

function SummaryCard({ icon: Icon, label, value, accent, detail }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      className="glass-panel relative overflow-hidden rounded-4xl p-5 shadow-soft"
    >
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ background: accent || "linear-gradient(90deg, #ff8f70, #7a5cff)" }}
      />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/70">{label}</p>
          <h3 className="mt-2 font-display text-3xl font-semibold text-white">{value}</h3>
          {detail ? <p className="mt-2 text-sm text-white/60">{detail}</p> : null}
        </div>
        {Icon ? (
          <div className="rounded-2xl bg-white/10 p-3 text-white">
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

export default SummaryCard;
