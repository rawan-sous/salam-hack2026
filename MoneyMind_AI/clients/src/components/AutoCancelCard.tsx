import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import type { DemoUser } from "@/lib/demo-data";

export function AutoCancelCard({ user }: { user: DemoUser }) {
  const [enabled, setEnabled] = useState(false);
  const [cancelled, setCancelled] = useState<string[]>([]);

  // 🔥 Active subscriptions (not cancelled)
  const candidates = (user.subscriptions || []).filter(
    (s) => !cancelled.includes(s.id)
  );

  // 🔥 DEMO LOGIC (force behavior per user)
  let riskySubs: typeof candidates = [];

  if (user.id === "smart") {
    riskySubs = []; // no cancel options
  } else if (user.id === "average") {
    riskySubs = candidates.slice(0, 2); // show 2
  } else {
    riskySubs = candidates.slice(0, 4); // show more
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl border border-border bg-gradient-card p-6 shadow-card backdrop-blur-xl"
    >
      {/* HEADER */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary-glow">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold">Auto-Cancel</h3>
            <p className="text-xs text-muted-foreground">
              AI detects subscriptions you should cancel
            </p>
          </div>
        </div>

        {/* TOGGLE */}
        <button
          onClick={() => setEnabled(!enabled)}
          className={`relative h-7 w-12 rounded-full transition-colors ${
            enabled ? "bg-gradient-primary" : "bg-accent"
          }`}
        >
          <motion.span
            animate={{
              left: enabled ? "calc(100% - 22px)" : "2px",
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 h-5 w-5 rounded-full bg-foreground shadow-card"
          />
        </button>
      </div>

      {/* CONTENT */}
      <AnimatePresence mode="wait">
        {/* SHOW OPTIONS */}
        {enabled && riskySubs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 space-y-3"
          >
            {riskySubs.map((sub) => (
              <div
                key={sub.id}
                className="rounded-xl border border-border bg-background/40 p-4"
              >
                {/* TOP */}
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{sub.icon}</span>
                    <span className="font-medium">{sub.name}</span>
                  </span>
                  <span className="text-xs text-muted-foreground">
                    low usage detected
                  </span>
                </div>

                {/* PROGRESS (fake visual) */}
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-accent">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "80%" }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full bg-danger"
                  />
                </div>

                {/* ACTION */}
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    AI recommends cancelling — save{" "}
                    {(sub.price * 12).toFixed(0)}€/year
                  </p>

                  <button
                    onClick={() =>
                      setCancelled([...cancelled, sub.id])
                    }
                    className="rounded-full bg-danger px-3 py-1.5 text-xs font-medium text-danger-foreground hover:scale-105 transition"
                  >
                    Cancel now
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* EMPTY STATE */}
        {enabled && riskySubs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 text-sm text-muted-foreground"
          >
            {user.id === "smart"
              ? "Great job! Your subscriptions are optimized 🌿"
              : "No risky subscriptions detected 🎉"}
          </motion.div>
        )}

        {/* SUCCESS MESSAGE */}
        {cancelled.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {cancelled.length} subscription
              {cancelled.length > 1 ? "s" : ""} cancelled — savings applied!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}