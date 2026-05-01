import { motion } from "framer-motion";
import type { Subscription } from "@/lib/demo-data";
function getUsageTime(usage: string) {
  switch (usage) {
    case "high":
      return "2–3h/day";
    case "medium":
      return "45–90min/day";
    case "low":
      return "<20min/day";
    default:
      return "-";
  }
}

function getRecommendation(sub: any) {
  if (sub.status === "waste") {
    return "Low usage detected — consider cancelling to save money.";
  }

  if (sub.category === "Streaming") {
    return "Try balancing entertainment with productivity activities.";
  }

  if (sub.category === "Music") {
    return "Good for focus — use it during work or study sessions.";
  }

  if (sub.category === "Productivity") {
    return "Great investment — keep using it consistently.";
  }

  return "Review your usage to ensure you're getting value.";
}

const statusStyles: Record<Subscription["status"], { dot: string; chip: string; label: string }> = {
  good:     { dot: "bg-success",  chip: "bg-success/15 text-success border-success/30",   label: "Good" },
  moderate: { dot: "bg-warning",  chip: "bg-warning/15 text-warning border-warning/30",   label: "Moderate" },
  waste:    { dot: "bg-danger",   chip: "bg-danger/15 text-danger border-danger/30",      label: "Waste" },
};

const usageBars: Record<Subscription["usage"], number> = { low: 25, medium: 60, high: 95 };

export function SubscriptionCard({ sub, index }: { sub: Subscription; index: number }) {
  const s = statusStyles[sub.status];
  const usagePct = usageBars[sub.usage];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden rounded-xl border border-border bg-gradient-card p-4 shadow-card transition-shadow hover:shadow-elevated"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-2xl">
            {sub.icon}
          </div>
          <div>
            <h4 className="font-semibold leading-tight">{sub.name}</h4>
            <p className="text-xs text-muted-foreground">{sub.category}</p>
          </div>
        </div>
        <span className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${s.chip}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <div className="text-2xl font-bold tracking-tight">
            {sub.price.toFixed(2)}<span className="text-sm font-medium text-muted-foreground">€/mo</span>
          </div>
          <p className="text-xs text-muted-foreground">Last used {sub.lastUsedDays}d ago</p>
        </div>
        <div className="w-24">
          <div className="mb-1 flex justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
            <span>Usage</span>
            <span>{sub.usage}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-accent">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${usagePct}%` }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.04, ease: "easeOut" }}
              className={`h-full rounded-full ${
                sub.usage === "high" ? "bg-success" : sub.usage === "medium" ? "bg-warning" : "bg-danger"
              }`}
            />
          </div>
        </div>
      </div>
      {/* 🔥 HOVER AI PANEL */}
<div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
  <div className="absolute inset-0 rounded-xl bg-black/80 backdrop-blur-md p-4 text-white flex flex-col justify-between">
    
    <div>
      <p className="text-xs uppercase text-white/60 mb-1">
        AI Insight
      </p>

      <p className="text-sm font-medium">
        Usage: {getUsageTime(sub.usage)}
      </p>

      <p className="mt-2 text-xs text-white/80">
        {getRecommendation(sub)}
      </p>
    </div>

    <div className="text-xs text-white/60">
      {sub.lastUsedDays > 15
        ? "⚠️ Inactive recently"
        : "✔️ Active usage"}
    </div>

  </div>
</div>
    </motion.div>
  );
}
