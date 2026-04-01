import GlassCard from "../common/GlassCard";
import Button from "../common/Button";
import StatusPill from "../common/StatusPill";
import ErrorState from "../states/ErrorState";

function TextClaimAnalyzer({
  textInput,
  setTextInput,
  onAnalyze,
  loadingAnalysis,
  error,
}) {
  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-3">
        <h3 className="text-xl font-bold text-slate-950">Claim Analyzer</h3>
        <StatusPill label="Social + text snippets" tone="warning" />
      </div>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        Drop in a post, forwarded message, or rumor headline to simulate direct NLP claim
        detection without a URL.
      </p>

      <div className="mt-6">
        <textarea
          value={textInput}
          onChange={(event) => setTextInput(event.target.value)}
          rows={7}
          placeholder="Example: A viral post says the election was canceled in three states after a secret court order..."
          className="w-full rounded-[24px] border border-slate-200 bg-white px-4 py-4 text-sm leading-7 outline-none transition focus:border-brand-400"
        />
      </div>

      {error.type === "analysis" ? <ErrorState message={error.message} className="mt-4" /> : null}

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="max-w-xl text-xs leading-6 text-slate-500">
          The mock ML pipeline will infer fake likelihood, bias, sentiment, credibility, and
          highlighted suspicious entities from the submitted text.
        </p>
        <Button onClick={() => onAnalyze("text")} disabled={loadingAnalysis}>
          {loadingAnalysis ? "Analyzing..." : "Analyze Claim"}
        </Button>
      </div>
    </GlassCard>
  );
}

export default TextClaimAnalyzer;
