export const RISK_COLORS = {
  Low: "#10B981",      // green
  Medium: "#F59E0B",   // yellow/amber
  High: "#EF4444",     // red
  Critical: "#7F1D1D", // deep red
};

export function getRiskColor(level) {
  return RISK_COLORS[level] || "#9CA3AF"; // gray fallback for unknown values
}