function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 px-4 py-8 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-slate-900">VerityAI</p>
          <p>Portfolio-grade frontend concept for misinformation detection workflows.</p>
        </div>
        <p>Built with React, Tailwind, Axios, Framer Motion, and Recharts.</p>
      </div>
    </footer>
  );
}

export default Footer;
