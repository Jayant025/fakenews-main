function ErrorState({ message, className = "" }) {
  return (
    <div className={`rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 ${className}`}>
      <p className="text-sm font-medium text-rose-700">{message}</p>
    </div>
  );
}

export default ErrorState;
