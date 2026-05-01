import type { Subscription } from "./demo-data";

export interface AnalyzeInput {
  income: number;
  expenses: number;
  subscriptions: Subscription[];
}

export interface AnalyzeOutput {
  wasted_money: number;
  recommendations: string[];
  risk_level: "low" | "medium" | "high";
  projected_balance_30d: number;
  potential_yearly_savings: number;
}

/**
 * Simulated AI analysis:
 * - Low usage + price > 8€ => waste
 * - expenses > income => high risk
 * - waste > 10% of expenses => medium+ risk
 */
export function analyze(input: AnalyzeInput): AnalyzeOutput {
  const { income, expenses, subscriptions } = input;

  const wastedSubs = subscriptions.filter(
    (s) => s.status === "waste" || (s.usage === "low" && s.price >= 8)
  );
  const wasted_money = +wastedSubs.reduce((sum, s) => sum + s.price, 0).toFixed(2);

  const net = income - expenses;
  const wasteRatio = expenses > 0 ? wasted_money / expenses : 0;

  let risk_level: AnalyzeOutput["risk_level"] = "low";
  if (net < 0 || wasteRatio > 0.18) risk_level = "high";
  else if (wasteRatio > 0.08 || net < income * 0.1) risk_level = "medium";

  const recommendations: string[] = [];
  if (wastedSubs.length > 0) {
    recommendations.push(
      `Cancel ${wastedSubs.length} under-used subscription${wastedSubs.length > 1 ? "s" : ""} to save ${(wasted_money * 12).toFixed(0)}€/year.`
    );
  }
  if (net < 0) {
    recommendations.push(
      `You spend ${Math.abs(net).toFixed(0)}€ more than you earn — set a weekly cap immediately.`
    );
  } else if (net < income * 0.15) {
    recommendations.push(`Aim to save at least 15% of income (${(income * 0.15).toFixed(0)}€/month).`);
  }
  const moderate = subscriptions.filter((s) => s.status === "moderate");
  if (moderate.length > 0) {
    recommendations.push(
      `Review ${moderate.length} moderately-used service${moderate.length > 1 ? "s" : ""} to reclaim ~${(moderate.reduce((a, s) => a + s.price, 0) * 0.5).toFixed(0)}€/month.`
    );
  }
  if (recommendations.length === 0) {
    recommendations.push("You're on track — keep it up! 🎯");
  }

  return {
    wasted_money,
    recommendations,
    risk_level,
    projected_balance_30d: +(net).toFixed(2),
    potential_yearly_savings: +(wasted_money * 12).toFixed(2),
  };
}
