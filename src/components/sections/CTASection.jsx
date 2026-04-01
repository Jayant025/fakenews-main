import { motion } from "framer-motion";
import Button from "../common/Button";

function CTASection() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-slate-950 px-8 py-12 text-white shadow-glow sm:px-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky">
              Start Building
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Ship a resume-worthy misinformation detection frontend
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              This concept app is ready to connect to a Python or Node ML backend later. The
              UI already covers preview, analysis, extension UX, and explainable result
              visualization.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Button
              onClick={() => document.querySelector("#analyzer")?.scrollIntoView()}
              className="w-full sm:w-auto"
            >
              Explore Analyzer
            </Button>
            <Button
              variant="ghost"
              className="w-full border border-white/10 bg-white/10 text-white hover:bg-white/15 sm:w-auto"
            >
              Connect ML Backend
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default CTASection;
