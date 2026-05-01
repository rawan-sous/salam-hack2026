import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, Area, AreaChart,
} from "recharts";
import type { DemoUser } from "@/lib/demo-data";

const COLORS = [
  "oklch(0.62 0.2 280)",
  "oklch(0.72 0.18 150)",
  "oklch(0.78 0.16 75)",
  "oklch(0.65 0.22 25)",
  "oklch(0.7 0.18 220)",
  "oklch(0.6 0.12 320)",
];

function ChartCard({ title, subtitle, children, delay = 0 }: { title: string; subtitle?: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-2xl border border-border bg-gradient-card p-6 shadow-card backdrop-blur-xl"
    >
      <div className="mb-4">
        <h3 className="font-semibold">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
}

export function CategoryPie({ user }: { user: DemoUser }) {
  return (
    <ChartCard title="Spending by category" subtitle="Where your money goes" delay={0.1}>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={user.categories}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={95}
              paddingAngle={2}
              animationDuration={800}
            >
              {user.categories.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="oklch(0.18 0.04 264)" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "oklch(0.245 0.04 263)",
                border: "1px solid oklch(1 0 0 / 0.1)",
                borderRadius: "0.75rem",
                color: "oklch(0.93 0.015 250)",
              }}
              formatter={(v: number) => [`${v}€`, ""]}
            />
            <Legend
              verticalAlign="bottom"
              wrapperStyle={{ fontSize: "11px", color: "oklch(0.7 0.02 250)" }}
              iconSize={8}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export function TrendChart({ user }: { user: DemoUser }) {
  return (
    <ChartCard title="Monthly spending trend" subtitle="Smart vs wasted over 6 months" delay={0.2}>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={user.trend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="gSmart" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.62 0.2 280)" stopOpacity={0.7} />
                <stop offset="100%" stopColor="oklch(0.62 0.2 280)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gWaste" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.65 0.22 25)" stopOpacity={0.7} />
                <stop offset="100%" stopColor="oklch(0.65 0.22 25)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
            <XAxis dataKey="month" stroke="oklch(0.7 0.02 250)" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="oklch(0.7 0.02 250)" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                background: "oklch(0.245 0.04 263)",
                border: "1px solid oklch(1 0 0 / 0.1)",
                borderRadius: "0.75rem",
                color: "oklch(0.93 0.015 250)",
              }}
              formatter={(v: number) => `${v}€`}
            />
            <Legend wrapperStyle={{ fontSize: "11px" }} />
            <Area type="monotone" dataKey="smart" name="Smart" stroke="oklch(0.62 0.2 280)" strokeWidth={2} fill="url(#gSmart)" animationDuration={900} />
            <Area type="monotone" dataKey="wasted" name="Wasted" stroke="oklch(0.65 0.22 25)" strokeWidth={2} fill="url(#gWaste)" animationDuration={900} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
