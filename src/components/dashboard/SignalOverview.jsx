import GlassCard from "../common/GlassCard";

function MetricTile({ title, value, subtitle, accent }) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{title}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <p className={`text-3xl font-extrabold ${accent}`}>{value}</p>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function SignalOverview({ analysis }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <MetricTile
        title="Fake likelihood"
        value={`${analysis.fakeLikelihood}%`}
        subtitle="Probability the content is misleading or fabricated"
        accent="text-rose-500"
      />
      <MetricTile
        title="Real likelihood"
        value={`${analysis.realLikelihood}%`}
        subtitle="Probability the content is grounded in verifiable reporting"
        accent="text-emerald-500"
      />
      <MetricTile
        title="Political bias"
        value={analysis.bias.label}
        subtitle={`Bias indicator score: ${analysis.bias.score}/100`}
        accent="text-brand-600"
      />
      <MetricTile
        title="Emotional sentiment"
        value={analysis.sentiment.label}
        subtitle={`Emotion score: ${analysis.sentiment.score}/100`}
        accent="text-amber-500"
      />
      <div className="sm:col-span-2">
        <GlassCard className="p-5">
          <p className="text-sm text-slate-500">Source credibility score</p>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-4xl font-extrabold text-slate-950">{analysis.sourceCredibility}</p>
              <p className="mt-2 text-sm text-slate-600">
                Derived from outlet reputation, metadata consistency, and attribution patterns.
              </p>
            </div>
            <div className="h-3 w-full max-w-xs overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-400 to-brand-500"
                style={{ width: `${analysis.sourceCredibility}%` }}
              />
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export default SignalOverview;
