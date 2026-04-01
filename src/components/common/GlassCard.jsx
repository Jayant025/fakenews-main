import { cn } from "../../utils/helpers";

function GlassCard({ children, className = "" }) {
  return (
    <div
      className={cn(
        "panel-gradient rounded-[28px] border border-white/70 shadow-soft backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}

export default GlassCard;
