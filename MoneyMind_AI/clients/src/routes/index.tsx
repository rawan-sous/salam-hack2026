import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Sparkles, ShieldCheck, TrendingUp, LineChart } from "lucide-react";
import { NavBar } from "@/components/NavBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MoneyMind AI — Take Control of Your Money with AI" },
      { name: "description", content: "Understand your spending. Eliminate waste. Save smarter with AI-powered financial insights." },
      { property: "og:title", content: "MoneyMind AI" },
      { property: "og:description", content: "Your personal AI financial coach." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-primary/30 blur-3xl animate-blob" />
        <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-secondary/20 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
        <div className="absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-primary-glow/20 blur-3xl animate-blob" style={{ animationDelay: "8s" }} />
      </div>

      <NavBar />

      <main className="mx-auto max-w-7xl px-6">
        {/* Hero */}
        <section className="flex min-h-[80vh] flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary-glow" />
            AI-powered financial coach
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
          >
            Take Control of Your Money <br />
            with <span className="gradient-text">AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            Understand your spending. Eliminate waste. Save smarter — automatically.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-base font-semibold text-primary-foreground glow-primary transition-transform hover:scale-105"
            >
              Start Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#features"
              className="glass rounded-full px-6 py-3.5 text-base font-medium transition-colors hover:bg-accent"
            >
              See how it works
            </a>
          </motion.div>

          {/* Floating preview card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {[
              { label: "Wasted", value: "285€", tone: "danger" },
              { label: "Smart", value: "2,025€", tone: "primary" },
              { label: "Saving potential", value: "+1,306€/yr", tone: "success" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                whileHover={{ y: -4 }}
                className="glass-strong rounded-2xl p-5 text-left shadow-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
                <p className={`mt-2 text-2xl font-bold ${
                  s.tone === "danger" ? "text-danger" : s.tone === "success" ? "text-success" : "gradient-text"
                }`}>{s.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Features */}
        <section id="features" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Built like a real <span className="gradient-text">fintech product</span>
            </h2>
            <p className="mt-3 text-muted-foreground">Everything you need to spot waste and save in under a minute.</p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: Brain, title: "AI Insights", desc: "Personalized recommendations that explain exactly where your money leaks." },
              { icon: ShieldCheck, title: "Auto-Cancel", desc: "Subscriptions inactive for 30 days are flagged and cancelled automatically." },
              { icon: TrendingUp, title: "Smart Predictions", desc: "Forecast your balance and know exactly when to course-correct." },
              { icon: LineChart, title: "Visual Trends", desc: "Beautiful charts that make your spending impossible to ignore." },
              { icon: Sparkles, title: "3 Demo Profiles", desc: "Switch between Smart, Average, and Heavy spenders to see the AI react." },
              { icon: ArrowRight, title: "One-click Action", desc: "From insight to action in a single tap — no spreadsheets." },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-border bg-gradient-card p-6 shadow-card transition-shadow hover:shadow-elevated"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary glow-primary">
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-card p-12 text-center shadow-elevated"
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl font-bold md:text-4xl">Ready to meet your AI money coach?</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                Try the live demo — no sign-up, no real data. See your insights in 30 seconds.
              </p>
              <Link
                to="/dashboard"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-base font-semibold text-primary-foreground glow-primary transition-transform hover:scale-105"
              >
                Launch dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </section>

        <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} MoneyMind AI — Demo. Simulated data, no real financial information.
        </footer>
      </main>
    </div>
  );
}
