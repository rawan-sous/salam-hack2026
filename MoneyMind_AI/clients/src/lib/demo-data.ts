export type UsageLevel = "low" | "medium" | "high";
export type SubStatus = "good" | "moderate" | "waste";

export interface Subscription {
  id: string;
  name: string;
  category: string;
  price: number;          // monthly EUR
  usage: UsageLevel;
  lastUsedDays: number;   // days since last use
  status: SubStatus;
  icon: string;           // emoji
}

export interface CategorySpend {
  name: string;
  value: number;
}

export interface MonthlyPoint {
  month: string;
  smart: number;
  wasted: number;
}

export interface DemoUser {
  id: "smart" | "average" | "wasting";
  name: string;
  tagline: string;
  avatar: string;
  income: number;
  totalSpending: number;
  smartSpending: number;
  wastedMoney: number;
  balance: number;
  daysToZero: number;
  potentialMonthlySaving: number;
  subscriptions: Subscription[];
  categories: CategorySpend[];
  trend: MonthlyPoint[];
  insights: string[];
}

const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];

export const DEMO_USERS: DemoUser[] = [
  {
    id: "smart",
    name: "Léa — Smart Saver",
    tagline: "Disciplined spender, low waste",
    avatar: "🌿",
    income: 3200,
    totalSpending: 1850,
    smartSpending: 1780,
    wastedMoney: 70,
    balance: 4120,
    daysToZero: 67,
    potentialMonthlySaving: 25,
    subscriptions: [
      { id: "s1", name: "Netflix",   category: "Streaming",   price: 13.99, usage: "high",   lastUsedDays: 1,  status: "good",     icon: "🎬" },
      { id: "s2", name: "Spotify",   category: "Music",       price: 9.99,  usage: "high",   lastUsedDays: 0,  status: "good",     icon: "🎧" },
      { id: "s3", name: "Notion",    category: "Productivity",price: 8.00,  usage: "high",   lastUsedDays: 0,  status: "good",     icon: "📝" },
      { id: "s4", name: "iCloud+",   category: "Storage",     price: 2.99,  usage: "medium", lastUsedDays: 4,  status: "good",     icon: "☁️" },
      { id: "s5", name: "Headspace", category: "Wellness",    price: 12.99, usage: "medium", lastUsedDays: 9,  status: "moderate", icon: "🧘" },
    ],
    categories: [
      { name: "Housing",       value: 850 },
      { name: "Food",          value: 380 },
      { name: "Transport",     value: 180 },
      { name: "Subscriptions", value: 48  },
      { name: "Leisure",       value: 220 },
      { name: "Other",         value: 172 },
    ],
    trend: months.map((m, i) => ({
      month: m,
      smart:  1700 + Math.round(Math.sin(i) * 60),
      wasted: 40 + Math.round(Math.cos(i) * 15) + 30,
    })),
    insights: [
      "Excellent control — only 3.8% of your spending is wasted.",
      "You could still save ~25€/month by reviewing Headspace usage.",
      "At this pace, your savings grow by 1,350€ per quarter.",
    ],
  },
  {
    id: "average",
    name: "Marc — Average Spender",
    tagline: "A few leaks worth fixing",
    avatar: "⚖️",
    income: 2800,
    totalSpending: 2310,
    smartSpending: 2025,
    wastedMoney: 285,
    balance: 1650,
    daysToZero: 32,
    potentialMonthlySaving: 180,
    subscriptions: [
      { id: "a1", name: "Netflix",       category: "Streaming",   price: 17.99, usage: "high",   lastUsedDays: 2,  status: "good",     icon: "🎬" },
      { id: "a2", name: "Disney+",       category: "Streaming",   price: 8.99,  usage: "low",    lastUsedDays: 22, status: "waste",    icon: "🏰" },
      { id: "a3", name: "Spotify",       category: "Music",       price: 9.99,  usage: "medium", lastUsedDays: 5,  status: "moderate", icon: "🎧" },
      { id: "a4", name: "Adobe CC",      category: "Software",    price: 59.99, usage: "low",    lastUsedDays: 18, status: "waste",    icon: "🎨" },
      { id: "a5", name: "Gym Premium",   category: "Wellness",    price: 39.99, usage: "low",    lastUsedDays: 26, status: "waste",    icon: "💪" },
      { id: "a6", name: "Dropbox",       category: "Storage",     price: 11.99, usage: "medium", lastUsedDays: 7,  status: "moderate", icon: "📦" },
      { id: "a7", name: "NYT",           category: "News",        price: 4.99,  usage: "high",   lastUsedDays: 1,  status: "good",     icon: "📰" },
    ],
    categories: [
      { name: "Housing",       value: 980 },
      { name: "Food",          value: 520 },
      { name: "Transport",     value: 260 },
      { name: "Subscriptions", value: 154 },
      { name: "Leisure",       value: 280 },
      { name: "Other",         value: 116 },
    ],
    trend: months.map((m, i) => ({
      month: m,
      smart:  2000 + Math.round(Math.sin(i + 1) * 90),
      wasted: 240 + Math.round(Math.cos(i) * 40) + i * 8,
    })),
    insights: [
      "You're wasting 285€/month on under-used subscriptions.",
      "Cancelling Disney+, Adobe CC and Gym Premium would save 1,306€/year.",
      "Your spending spikes early in the month — consider a weekly budget.",
    ],
  },
  {
    id: "wasting",
    name: "Sophie — Heavy Spender",
    tagline: "Major leaks, urgent action needed",
    avatar: "🔥",
    income: 2400,
    totalSpending: 2680,
    smartSpending: 2080,
    wastedMoney: 600,
    balance: 420,
    daysToZero: 9,
    potentialMonthlySaving: 480,
    subscriptions: [
      { id: "w1", name: "Netflix Premium", category: "Streaming",   price: 19.99, usage: "low",    lastUsedDays: 19, status: "waste",    icon: "🎬" },
      { id: "w2", name: "HBO Max",         category: "Streaming",   price: 15.99, usage: "low",    lastUsedDays: 27, status: "waste",    icon: "📺" },
      { id: "w3", name: "Disney+",         category: "Streaming",   price: 8.99,  usage: "low",    lastUsedDays: 31, status: "waste",    icon: "🏰" },
      { id: "w4", name: "Apple Music",     category: "Music",       price: 10.99, usage: "low",    lastUsedDays: 14, status: "waste",    icon: "🎵" },
      { id: "w5", name: "Spotify Family",  category: "Music",       price: 17.99, usage: "medium", lastUsedDays: 6,  status: "moderate", icon: "🎧" },
      { id: "w6", name: "MasterClass",     category: "Education",   price: 19.00, usage: "low",    lastUsedDays: 45, status: "waste",    icon: "🎓" },
      { id: "w7", name: "Audible",         category: "Books",       price: 14.95, usage: "low",    lastUsedDays: 23, status: "waste",    icon: "📚" },
      { id: "w8", name: "Cloud Storage 2TB",category:"Storage",     price: 9.99,  usage: "medium", lastUsedDays: 8,  status: "moderate", icon: "☁️" },
      { id: "w9", name: "Premium Gym",     category: "Wellness",    price: 49.99, usage: "low",    lastUsedDays: 38, status: "waste",    icon: "💪" },
    ],
    categories: [
      { name: "Housing",       value: 1100 },
      { name: "Food",          value: 580  },
      { name: "Transport",     value: 220  },
      { name: "Subscriptions", value: 167  },
      { name: "Leisure",       value: 430  },
      { name: "Other",         value: 183  },
    ],
    trend: months.map((m, i) => ({
      month: m,
      smart:  2050 + Math.round(Math.sin(i) * 60),
      wasted: 480 + i * 25 + Math.round(Math.cos(i) * 30),
    })),
    insights: [
      "🚨 You spend more than you earn — 280€ deficit this month.",
      "7 subscriptions flagged as waste — cancelling them saves 5,760€/year.",
      "At this rate, your balance hits zero in 9 days.",
    ],
  },
];

export function getUser(id: DemoUser["id"]): DemoUser {
  return DEMO_USERS.find((u) => u.id === id) ?? DEMO_USERS[1];
}
