import { motion } from "framer-motion";
import Button from "../common/Button";

function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-slate-950/55 px-5 py-3 text-white backdrop-blur-xl">
        <div>
          <p className="text-lg font-extrabold tracking-tight">VerityAI</p>
          <p className="text-xs text-slate-300">Fake News Intelligence Platform</p>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#analyzer" className="transition hover:text-white">
            Analyzer
          </a>
          <a href="#dashboard" className="transition hover:text-white">
            Dashboard
          </a>
        </nav>
        <Button className="hidden md:inline-flex" variant="secondary">
          Request Demo
        </Button>
      </div>
    </motion.header>
  );
}

export default Navbar;
