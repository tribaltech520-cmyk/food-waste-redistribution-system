import { Sparkles } from "lucide-react";

function BrandMark({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-apricot via-blush to-plum shadow-glow">
        <Sparkles className="h-5 w-5 text-white" />
      </div>
      <div>
        <p className={`font-display ${compact ? "text-lg" : "text-xl"} font-semibold text-white`}>
          FoodLoop
        </p>
        <p className="text-xs uppercase tracking-[0.28em] text-white/60">
          Redistribution System
        </p>
      </div>
    </div>
  );
}

export default BrandMark;
