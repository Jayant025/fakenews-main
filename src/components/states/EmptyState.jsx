function EmptyState({ title, description }) {
  return (
    <div className="rounded-[26px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
      <h4 className="text-lg font-bold text-slate-900">{title}</h4>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">{description}</p>
    </div>
  );
}

export default EmptyState;
