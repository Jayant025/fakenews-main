import { motion } from "framer-motion";
import GlassCard from "../common/GlassCard";

const overlayTags = ["trust score 34", "headline mismatch", "source warning"];

function ExtensionMockup() {
  return (
    <GlassCard className="overflow-hidden p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-500">
            Chrome Extension
          </p>
          <h3 className="mt-2 text-xl font-bold text-slate-950">Popup + trust overlay mockup</h3>
        </div>
        <div className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">
          Prototype
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="rounded-[28px] bg-slate-950 p-4 text-white shadow-soft"
        >
          <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">VerityAI Scan</p>
                <p className="text-lg font-bold">Active Tab Check</p>
              </div>
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-5 rounded-3xl bg-white/5 p-4">
              <p className="text-sm text-slate-300">Current page</p>
              <p className="mt-2 text-sm font-semibold leading-6">
                Viral post claims major blackout was coordinated to hide protest footage
              </p>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "34%" }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-gradient-to-r from-rose-400 to-amber-300"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-slate-300">Trust score</span>
              <span className="text-2xl font-extrabold text-rose-300">34</span>
            </div>
            <button className="mt-5 w-full rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white">
              Scan Active Tab
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="rounded-[28px] border border-slate-200 bg-white p-5"
        >
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">In-page trust overlay</p>
                <p className="text-xl font-bold text-slate-950">Context strip on article pages</p>
              </div>
              <div className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                needs verification
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(160deg,#eff6ff,#ffffff)] p-5 shadow-inner">
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <p className="text-sm font-bold text-slate-950">
                  Trust overlay: real-time scan on the active tab
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The article uses strong emotional wording and references unnamed officials
                  without linking any primary document.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {overlayTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </GlassCard>
  );
}

export default ExtensionMockup;
