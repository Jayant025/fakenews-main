import { motion } from "framer-motion";
import { trustTone } from "../../utils/helpers";

function ConfidenceGauge({ score, label }) {
  return (
    <div className="rounded-[28px] bg-slate-950 p-6 text-white">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Animated confidence meter</p>
          <p className="mt-2 text-5xl font-extrabold">{score}</p>
        </div>
        <div className={`rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ${trustTone(score)}`}>
          {label}
        </div>
      </div>
      <div className="mt-6 h-4 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-300"
        />
      </div>
    </div>
  );
}

export default ConfidenceGauge;
