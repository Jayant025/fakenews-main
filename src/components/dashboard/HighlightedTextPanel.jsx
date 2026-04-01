import GlassCard from "../common/GlassCard";

const entityClassMap = {
  people: "entity-people",
  org: "entity-org",
  date: "entity-date",
  location: "entity-location",
  claim: "entity-claim",
  plain: "",
};

const legend = [
  { label: "People", className: "entity-people" },
  { label: "Organizations", className: "entity-org" },
  { label: "Dates", className: "entity-date" },
  { label: "Locations", className: "entity-location" },
  { label: "Suspicious claims", className: "entity-claim" },
];

function HighlightedTextPanel({ segments }) {
  return (
    <GlassCard className="p-6 sm:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-500">
            NLP Highlights
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-950">
            Entity-aware suspicious text extraction
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {legend.map((item) => (
            <span
              key={item.label}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${item.className}`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6">
        <p className="text-base leading-9 text-slate-700">
          {segments.map((segment, index) => (
            <span
              key={`${segment.text}-${index}`}
              className={
                segment.type === "plain"
                  ? ""
                  : `rounded-lg px-2 py-1 font-semibold ${entityClassMap[segment.type]}`
              }
            >
              {segment.text}
            </span>
          ))}
        </p>
      </div>
    </GlassCard>
  );
}

export default HighlightedTextPanel;
