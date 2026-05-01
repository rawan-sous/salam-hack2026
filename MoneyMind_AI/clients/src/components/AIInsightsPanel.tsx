import { motion } from "framer-motion";
import { Brain, Sparkles, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import type { DemoUser } from "@/lib/demo-data";

export function AIInsightsPanel({ user }: { user: DemoUser }) {
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const yearlySavings = Math.round(user.wastedMoney * 12);
  const wastingSubs = user.subscriptions.filter((s) => s.status === "waste").length;

  const items = [
    {
      icon: <TrendingDown className="h-5 w-5" />,
      label: "Wasted this month",
      value: `${user.wastedMoney}€`,
      tone: "danger" as const,
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      label: `Cancel ${wastingSubs} subscription${wastingSubs !== 1 ? "s" : ""}`,
      value: `+${yearlySavings}€/year`,
      tone: "success" as const,
    },
    {
      icon: <TrendingUp className="h-5 w-5" />,
      label: "Potential monthly saving",
      value: `${user.potentialMonthlySaving}€`,
      tone: "primary" as const,
    },
  ];

  // 🔥 CALL AI BACKEND
  useEffect(() => {
    async function fetchAI() {
      try {
        setLoading(true);

        const res = await fetch("http://localhost:8000/insights", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            income: user.income,
            totalSpending: user.totalSpending,
            wastedMoney: user.wastedMoney,
            balance: user.balance,
            subscriptions: user.subscriptions.map((s) => ({
              name: s.name,
              usage: s.usage,
              status: s.status,
            })),
          }),
        });

        const data = await res.json();

        // split AI text into lines
        const lines = data.insights
          .split("\n")
          .filter((l: string) => l.trim().length > 0);

        setAiInsights(lines);
      } catch (err) {
        console.error("AI error:", err);
        setAiInsights(["AI analysis unavailable"]);
      } finally {
        setLoading(false);
      }
    }

    fetchAI();
  }, [user]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-card p-6 shadow-elevated"
    >
      {/* blobs */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-secondary/20 blur-3xl animate-blob" />

      <div className="relative">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary glow-primary">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">AI Insights</h3>
            <p className="text-xs text-muted-foreground">
              Personalized for {user.name.split(" ")[0]}
            </p>
          </div>
        </div>

        {/* TOP CARDS */}
        <div className="grid gap-3 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="rounded-xl border border-border bg-background/40 p-4 backdrop-blur"
            >
              <div
                className={`mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                  it.tone === "danger"
                    ? "bg-danger/15 text-danger"
                    : it.tone === "success"
                    ? "bg-success/15 text-success"
                    : "bg-primary/15 text-primary-glow"
                }`}
              >
                {it.icon}
              </div>
              <p className="text-xs text-muted-foreground">{it.label}</p>
              <p
                className={`mt-1 text-xl font-bold ${
                  it.tone === "danger"
                    ? "text-danger"
                    : it.tone === "success"
                    ? "text-success"
                    : "text-foreground"
                }`}
              >
                {it.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* AI TEXT */}
        <div className="mt-5 space-y-2">
          {loading ? (
            <p className="text-sm text-muted-foreground">
              AI is analyzing your behavior...
            </p>
          ) : (
            aiInsights.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-2 rounded-lg bg-background/30 px-3 py-2 text-sm text-muted-foreground"
              >
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-glow" />
                <span>{line}</span>
              </motion.p>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
}