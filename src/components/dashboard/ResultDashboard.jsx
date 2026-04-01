import SectionHeading from "../common/SectionHeading";
import GlassCard from "../common/GlassCard";
import ConfidenceGauge from "./ConfidenceGauge";
import SignalOverview from "./SignalOverview";
import AnalysisChartCard from "./AnalysisChartCard";
import SuspiciousTagsCard from "./SuspiciousTagsCard";
import ExplanationPanel from "./ExplanationPanel";
import HighlightedTextPanel from "./HighlightedTextPanel";
import DashboardSkeleton from "./DashboardSkeleton";
import { trustLabel } from "../../utils/helpers";

function ResultDashboard({ analysis, loading }) {
  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Result Dashboard"
        title="Model-driven trust scoring with explainable signals"
        description="A startup-style analytics surface for fake vs real likelihood, bias, sentiment, credibility, suspicious tags, and entity-level NLP highlights."
      />

      <GlassCard className="overflow-hidden p-6 sm:p-8">
        <div className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-500">
                Current verdict
              </p>
              <h3 className="mt-3 text-3xl font-extrabold text-slate-950">
                {analysis.headline}
              </h3>
              <p className="mt-3 text-sm text-slate-500">{analysis.source}</p>
              <p className="mt-5 text-base leading-7 text-slate-600">{analysis.summary}</p>
            </div>
            <ConfidenceGauge score={analysis.trustScore} label={trustLabel(analysis.trustScore)} />
          </div>

          <SignalOverview analysis={analysis} />
        </div>
      </GlassCard>

      <div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
        <AnalysisChartCard analysis={analysis} />
        <div className="grid gap-6">
          <SuspiciousTagsCard tags={analysis.suspiciousTags} />
          <ExplanationPanel explanation={analysis.explanation} />
        </div>
      </div>

      <HighlightedTextPanel segments={analysis.highlightedText} />
    </div>
  );
}

export default ResultDashboard;
