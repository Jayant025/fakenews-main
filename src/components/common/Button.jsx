import { motion } from "framer-motion";
import { cn } from "../../utils/helpers";

function Button({ children, className = "", variant = "primary", ...props }) {
  const variants = {
    primary:
      "bg-brand-500 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600",
    secondary:
      "bg-white/90 text-slate-900 border border-slate-200 hover:border-brand-300 hover:text-brand-700",
    ghost:
      "bg-slate-900/5 text-slate-700 hover:bg-slate-900/10",
  };

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-200",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;
