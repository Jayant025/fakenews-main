import StatusPill from "../common/StatusPill";

function ArticlePreviewCard({ article }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">
      <img src={article.image} alt={article.headline} className="h-56 w-full object-cover" />
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3">
          <StatusPill label={article.source} tone="neutral" />
          <StatusPill label={article.date} tone="warning" />
        </div>
        <h4 className="mt-4 text-2xl font-bold text-slate-950">{article.headline}</h4>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
          <span>By {article.author}</span>
          <span>{article.hostname}</span>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-600">{article.excerpt}</p>
      </div>
    </div>
  );
}

export default ArticlePreviewCard;
