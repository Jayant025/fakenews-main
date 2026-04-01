import GlassCard from "../common/GlassCard";

function ExplanationPanel({ explanation }) {
  return (
    <GlassCard className="p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-500">
        Explanation Panel
      </p>
      <h3 className="mt-2 text-2xl font-bold text-slate-950">Why the detector flagged this</h3>
      <div className="mt-6 space-y-4">
        {explanation.map((item, index) => (
          <div key={item} className="rounded-[24px] border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Insight 0{index + 1}
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">{item}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

export default ExplanationPanel;
