import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import GlassCard from "../common/GlassCard";

function AnalysisChartCard({ analysis }) {
  return (
    <GlassCard className="p-6">
      <div className="flex flex-col gap-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-500">
            Analytics Views
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-950">
            Radar and bar charts for model signals
          </h3>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="h-72 rounded-[24px] border border-slate-200 bg-white p-3">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={analysis.indicators}>
                <PolarGrid stroke="#dbe7f5" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#334155", fontSize: 12 }} />
                <Radar
                  name="Signals"
                  dataKey="score"
                  stroke="#249eff"
                  fill="#249eff"
                  fillOpacity={0.35}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="h-72 rounded-[24px] border border-slate-200 bg-white p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis.timeline}>
                <CartesianGrid vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 11 }} interval={0} />
                <YAxis tick={{ fill: "#475569", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#117fe6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export default AnalysisChartCard;
