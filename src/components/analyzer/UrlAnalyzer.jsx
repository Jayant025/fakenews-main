import { motion } from "framer-motion";
import GlassCard from "../common/GlassCard";
import Button from "../common/Button";
import Skeleton from "../common/Skeleton";
import StatusPill from "../common/StatusPill";
import ArticlePreviewCard from "./ArticlePreviewCard";
import ErrorState from "../states/ErrorState";
import EmptyState from "../states/EmptyState";

function UrlAnalyzer({
  urlInput,
  setUrlInput,
  onFetchPreview,
  onAnalyze,
  articlePreview,
  loadingPreview,
  loadingAnalysis,
  error,
}) {
  return (
    <GlassCard className="overflow-hidden p-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold text-slate-950">URL Analyzer</h3>
              <StatusPill label="Article preview pipeline" tone="success" />
            </div>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Pull article metadata before analysis so the user sees exactly what the model is
              scoring.
            </p>
          </div>
        </div>

        <div className="grid gap-4">
          <label className="text-sm font-semibold text-slate-700" htmlFor="news-url">
            News article URL
          </label>
          <div className="flex flex-col gap-3 lg:flex-row">
            <input
              id="news-url"
              value={urlInput}
              onChange={(event) => setUrlInput(event.target.value)}
              placeholder="https://news-site.com/article/viral-claim"
              className="min-h-14 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-0 transition focus:border-brand-400"
            />
            <div className="flex gap-3">
              <Button onClick={onFetchPreview} disabled={loadingPreview}>
                {loadingPreview ? "Loading..." : "Preview URL"}
              </Button>
              <Button
                onClick={() => onAnalyze("url")}
                variant="secondary"
                disabled={loadingAnalysis}
              >
                {loadingAnalysis ? "Analyzing..." : "Analyze URL"}
              </Button>
            </div>
          </div>
        </div>

        {error.type === "preview" ? <ErrorState message={error.message} /> : null}

        {loadingPreview ? (
          <div className="grid gap-4 rounded-[26px] border border-slate-200 bg-white p-5">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-full" />
          </div>
        ) : articlePreview ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <ArticlePreviewCard article={articlePreview} />
          </motion.div>
        ) : (
          <EmptyState
            title="No article preview yet"
            description="Paste a live article URL to populate headline, author, source, image, and publishing date before the trust scan."
          />
        )}
      </div>
    </GlassCard>
  );
}

export default UrlAnalyzer;
