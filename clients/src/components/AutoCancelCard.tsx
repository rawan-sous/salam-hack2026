import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import type { DemoUser } from "@/lib/demo-data";

export function AutoCancelCard({ user }: { user: DemoUser }) {
  const [enabled, setEnabled] = useState(false);
  const [cancelled, setCancelled] = useState<string[]>([]);

  // Sub closest to 30-day inactivity threshold
  const target = [...user.subscriptions]
    .filter((s) => s.lastUsedDays > 0 && !cancelled.includes(s.id))
    .sort((a, b) => b.lastUsedDays - a.lastUsedDays)[0];

  const progress = target ? Math.min(100, (target.lastUsedDays / 30) * 100) : 0;
  const willCancel = target && target.lastUsedDays >= 30;

  function handleCancel() {
    if (target) setCancelled([...cancelled, target.id]);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl border border-border bg-gradient-card p-6 shadow-card backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary-glow">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold">Auto-Cancel</h3>
            <p className="text-xs text-muted-foreground">
              Cancel subscriptions inactive for 30 days
            </p>
          </div>
        </div>

        <button
          onClick={() => setEnabled(!enabled)}
          className={`relative h-7 w-12 rounded-full transition-colors ${enabled ? "bg-gradient-primary" : "bg-accent"}`}
          aria-label="Toggle auto cancel"
        >
          {/* //style for  circle button */}
          <motion.span
            animate={{
              left: enabled ? "calc(100% - 22px)" : "2px",
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 h-5 w-5 rounded-full bg-foreground shadow-card"
          />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {enabled && target && (
          <motion.div
            key={target.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 overflow-hidden"
          >
            <div className="rounded-xl border border-border bg-background/40 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="text-lg">{target.icon}</span>
                  <span className="font-medium">{target.name}</span>
                </span>
                <span className="text-xs text-muted-foreground">
                  inactive {target.lastUsedDays}/30 days
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-accent">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full ${willCancel ? "bg-danger" : "bg-warning"}`}
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  {willCancel
                    ? `Ready to cancel — you'll save ${(target.price * 12).toFixed(0)}€/year`
                    : `${30 - target.lastUsedDays} days until auto-cancel triggers`}
                </p>
                {willCancel && (
                  <button
                    onClick={handleCancel}
                    className="rounded-full bg-danger px-3 py-1.5 text-xs font-medium text-danger-foreground transition-transform hover:scale-105"
                  >
                    Cancel now
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {cancelled.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {cancelled.length} subscription{cancelled.length > 1 ? "s" : ""} cancelled — saved
              this month!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
