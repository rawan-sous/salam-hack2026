import { motion } from "framer-motion";
import type { Subscription } from "@/lib/demo-data";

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
    </motion.div>
  );
}
