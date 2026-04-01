import { motion } from "framer-motion";
import Button from "../common/Button";
import GlassCard from "../common/GlassCard";

const stats = [
  { label: "Articles scored", value: "3.4M" },
  { label: "Signal features", value: "128" },
  { label: "Analyst teams", value: "42" },
];

function HeroSection() {
  return (
    <section className="px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-5 inline-flex rounded-full border border-brand-400/20 bg-brand-400/10 px-4 py-2 text-sm font-semibold text-sky"
          >
            AI-assisted detection for articles, claims, and browser sessions
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Detect misinformation with a{" "}
            <span className="text-gradient">premium explainable intelligence dashboard</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300"
          >
            VerityAI blends article previews, NLP-style entity highlighting, credibility
            scoring, and trust analytics into a single product-style experience built for
            researchers, journalists, and platform safety teams.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <Button onClick={() => document.querySelector("#analyzer")?.scrollIntoView()}>
              Launch Analyzer
            </Button>
            <Button
              variant="ghost"
              className="border border-white/10 bg-white/10 text-white hover:bg-white/15"
              onClick={() => document.querySelector("#dashboard")?.scrollIntoView()}
            >
              View Demo Dashboard
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36 }}
            className="mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm"
              >
                <p className="text-2xl font-extrabold text-white">{item.value}</p>
                <p className="mt-1 text-sm text-slate-300">{item.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          <GlassCard className="hero-card relative overflow-hidden border-white/10 p-6 text-white shadow-glow">
            <div className="absolute inset-x-10 top-0 h-24 rounded-full bg-brand-400/20 blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">Live verification board</p>
                  <p className="text-xl font-bold">Misinformation Pulse</p>
                </div>
                <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                  Monitor Active
                </div>
              </div>

              <div className="mt-8 grid gap-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-300">Trust score</p>
                      <p className="mt-1 text-5xl font-extrabold">34</p>
                    </div>
                    <div className="rounded-2xl bg-rose-400/15 px-4 py-2 text-sm font-semibold text-rose-200">
                      High fake-risk
                    </div>
                  </div>
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "34%" }}
                      transition={{ duration: 1.2, delay: 0.4 }}
                      className="h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-300"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-300">Political bias</p>
                    <p className="mt-2 text-2xl font-bold">Right Leaning</p>
                    <p className="mt-2 text-xs text-slate-400">
                      Detected via framing, quote balance, and entity context.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-300">Signal tags</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["fear appeal", "thin sourcing", "quote mismatch"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
