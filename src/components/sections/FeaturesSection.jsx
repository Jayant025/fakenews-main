import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading";
import GlassCard from "../common/GlassCard";
import { featureCards } from "../../data/mockData";

function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Platform Features"
          title="Built like a real newsroom intelligence product"
          description="The interface combines landing-page polish with dashboard-grade analysis surfaces, modern motion design, and clean component architecture."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featureCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <GlassCard className="h-full p-6 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                <div className="flex h-full flex-col">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-700">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">{card.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                    {card.description}
                  </p>
                  <div className="mt-8 rounded-3xl bg-slate-950 px-4 py-5 text-white">
                    <p className="text-3xl font-extrabold">{card.stat}</p>
                    <p className="mt-1 text-sm text-slate-300">{card.label}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
