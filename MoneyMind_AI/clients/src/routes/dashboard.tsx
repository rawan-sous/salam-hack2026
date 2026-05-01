import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Wallet, Sparkles, AlertTriangle } from "lucide-react";
import { NavBar } from "@/components/NavBar";
import { StatCard } from "@/components/StatCard";
import { SubscriptionCard } from "@/components/SubscriptionCard";
import { AIInsightsPanel } from "@/components/AIInsightsPanel";
import { CategoryPie, TrendChart } from "@/components/Charts";
import { AutoCancelCard } from "@/components/AutoCancelCard";
import { PredictionsCard } from "@/components/PredictionsCard";
import { UserSwitcher } from "@/components/UserSwitcher";
import { getUserData } from "../lib/getUserData";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — MoneyMind AI" },
      {
        name: "description",
        content:
          "Your AI-powered financial dashboard. Track spending, spot waste, and save smarter.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [userId, setUserId] = useState<"smart" | "average" | "wasting">(
    "average"
  );
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
   
    async function fetchData() {
      const data = await getUserData(userId);
      setUser(data);
      console.log("USER DATA:", data);
    }
     
    fetchData();
  }, [userId]);

  // ⏳ Loading state
  if (!user) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  return (
    <div className="relative min-h-screen pb-16">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-20 h-[400px] w-[400px] rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute right-0 top-1/2 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <NavBar sticky={false} />

      <main className="mx-auto max-w-7xl px-6 pt-4">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back</p>

            <AnimatePresence mode="wait">
              <motion.h1
                key={user.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold tracking-tight md:text-4xl"
              >
                {user.name} <span className="ml-1">{user.avatar}</span>
              </motion.h1>
            </AnimatePresence>

            <p className="mt-1 text-sm text-muted-foreground">
              {user.tagline}
            </p>
          </div>

          <UserSwitcher current={userId} onChange={setUserId} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
              <StatCard
                label="Total spending"
                value={`${user.totalSpending.toLocaleString()}€`}
                hint={`Income: ${user.income.toLocaleString()}€`}
                icon={<Wallet className="h-4 w-4" />}
              />

              <StatCard
                label="Smart spending"
                value={`${user.smartSpending.toLocaleString()}€`}
                hint={`${Math.round(
                  (user.smartSpending / user.totalSpending) * 100
                )}% of total`}
                variant="success"
                icon={<Sparkles className="h-4 w-4" />}
              />

              <StatCard
                label="Wasted money"
                value={`${user.wastedMoney}€`}
                hint={`${(user.wastedMoney * 12).toLocaleString()}€/year if unchecked`}
                variant="danger"
                icon={<AlertTriangle className="h-4 w-4" />}
              />
            </div>

            {/* AI Insights */}
            <AIInsightsPanel user={user} />

            {/* Charts */}
            <div className="grid gap-4 lg:grid-cols-2">
              <CategoryPie user={user} />
              <TrendChart user={user} />
            </div>

            {/* Predictions */}
            <div className="grid gap-4 lg:grid-cols-2">
              <PredictionsCard user={user} />
              <AutoCancelCard user={user} />
            </div>

            {/* Subscriptions */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="rounded-2xl border border-border bg-gradient-card p-6 shadow-card backdrop-blur-xl"
            >
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <h2 className="text-xl font-semibold">
                    Your subscriptions
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {user.subscriptions.length} active services
                  </p>
                </div>

                <div className="flex gap-2 text-xs">
                  <Legend dot="bg-success" label="Good" />
                  <Legend dot="bg-warning" label="Moderate" />
                  <Legend dot="bg-danger" label="Waste" />
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {user.subscriptions.map((s: any, i: number) => (
                  <SubscriptionCard key={s.id} sub={s} index={i} />
                ))}
              </div>
            </motion.section>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-2.5 py-1 text-muted-foreground">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}