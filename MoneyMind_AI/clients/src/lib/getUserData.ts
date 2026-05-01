import { supabase } from "./supabase";

export async function getUserData(userId: string) {
  // 1. Get user
  const { data: user, error: userError } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .single();

  if (userError) {
    console.error("USER ERROR:", userError);
  }

  // 2. Get subscriptions
  const { data: subscriptions } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId);

  // 3. Get trends (IMPORTANT: select exact fields)
  const { data: trends, error: trendError } = await supabase
    .from("monthly_trends")
    .select("month, smart, wasted")
    .eq("user_id", userId);

  if (trendError) {
    console.error("TREND ERROR:", trendError);
  }

  // 4. Get insights
  const { data: insights } = await supabase
    .from("insights")
    .select("*")
    .eq("user_id", userId);

  // 5. Build category breakdown from subscriptions (IMPORTANT FIX)
  const categoryMap: Record<string, number> = {};

  (subscriptions || []).forEach((s) => {
    categoryMap[s.category] =
      (categoryMap[s.category] || 0) + (s.price || 0);
  });

  const categories = Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value,
  }));

  // 6. Normalize trends (CRITICAL for charts)
  const trend = (trends || []).map((t) => ({
    month: t.month,
    smart: Number(t.smart) || 0,
    wasted: Number(t.wasted) || 0,
  }));

  // 7. Final return (UI-ready)
  return {
    id: user?.id,
    name: user?.name,
    avatar: user?.avatar,
    tagline: user?.tagline,

    income: user?.income ?? 0,
    totalSpending: user?.total_spending ?? 0,
    smartSpending: user?.smart_spending ?? 0,
    wastedMoney: user?.wasted_money ?? 0,

    balance: user?.balance ?? 0,
    daysToZero: user?.days_to_zero ?? 0,
    potentialMonthlySaving: user?.potential_monthly_saving ?? 0,

    subscriptions: subscriptions || [],
    trend,              // ✅ FIXED
    categories,         // ✅ FIXED
    insights: insights?.map((i) => i.message) || [],
  };
}