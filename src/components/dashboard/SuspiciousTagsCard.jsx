import GlassCard from "../common/GlassCard";

function SuspiciousTagsCard({ tags }) {
  return (
    <GlassCard className="p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-500">
        Suspicious Tags
      </p>
      <h3 className="mt-2 text-2xl font-bold text-slate-950">Risk signals surfaced by the model</h3>
      <div className="mt-6 flex flex-wrap gap-3">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700"
          >
            {tag}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}

export default SuspiciousTagsCard;
