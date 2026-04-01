export const cn = (...classes) => classes.filter(Boolean).join(" ");

export const trustTone = (score) => {
  if (score >= 70) return "text-emerald-500";
  if (score >= 45) return "text-amber-500";
  return "text-rose-500";
};

export const trustLabel = (score) => {
  if (score >= 70) return "Likely Trustworthy";
  if (score >= 45) return "Needs Verification";
  return "High Risk";
};
