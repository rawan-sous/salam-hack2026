import { motion } from "framer-motion";
import { AlertTriangle, Clock, PiggyBank } from "lucide-react";
import type { DemoUser } from "@/lib/demo-data";

export function PredictionsCard({ user }: { user: DemoUser }) {
  const critical = user.daysToZero <= 15;
  const moderate = user.daysToZero > 15 && user.daysToZero <= 45;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="rounded-2xl border border-border bg-gradient-card p-6 shadow-card backdrop-blur-xl"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
          <PiggyBank className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-semibold">AI Predictions</h3>
          <p className="text-xs text-muted-foreground">Forecast for the next 30 days</p>
        </div>
      </div>

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className={`flex items-start gap-3 rounded-xl border p-4 ${
            critical
              ? "border-danger/30 bg-gradient-danger"
              : moderate
              ? "border-warning/30 bg-warning/10"
              : "border-success/30 bg-gradient-success"
          }`}
        >
          <div
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
              critical ? "bg-danger/20 text-danger" : moderate ? "bg-warning/20 text-warning" : "bg-success/20 text-success"
            }`}
          >
            {critical ? <AlertTriangle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
          </div>
          <div>
            <p className="text-sm font-medium">
              {critical
                ? `🚨 At this rate, you will run out of money in ${user.daysToZero} days`
                : `At this rate, your balance will last ${user.daysToZero} days`}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Current balance: {user.balance.toLocaleString()}€
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4"
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary-glow">
            <PiggyBank className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium">
              You can save <span className="text-success">{user.potentialMonthlySaving}€</span> this month by acting on AI insights.
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              That's {(user.potentialMonthlySaving * 12).toLocaleString()}€/year reclaimed.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
