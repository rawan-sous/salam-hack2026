import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  variant?: "default" | "success" | "danger";
  icon?: ReactNode;
  delay?: number;
}

export function StatCard({ label, value, hint, variant = "default", icon, delay = 0 }: StatCardProps) {
  const accent =
    variant === "danger"
      ? "bg-gradient-danger border-danger/30"
      : variant === "success"
      ? "bg-gradient-success border-success/30"
      : "bg-gradient-card border-border";

  const valueColor =
    variant === "danger" ? "text-danger" : variant === "success" ? "text-success" : "text-foreground";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`group relative overflow-hidden rounded-2xl border p-6 shadow-card backdrop-blur-xl ${accent}`}
    >
      <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
        <div className="absolute -inset-px rounded-2xl bg-gradient-primary opacity-20 blur-xl" />
      </div>
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
          {icon && <div className="text-muted-foreground">{icon}</div>}
        </div>
        <motion.div
          key={value}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`mt-3 text-3xl font-bold tracking-tight ${valueColor}`}
        >
          {value}
        </motion.div>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </motion.div>
  );
}
