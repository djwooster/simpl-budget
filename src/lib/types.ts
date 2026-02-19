export type Category =
  | "Groceries"
  | "Dining"
  | "Transport"
  | "Entertainment"
  | "Shopping"
  | "Bills"
  | "Income";

export type TransactionStatus = "completed" | "pending";

export interface Transaction {
  id: string;
  date: string; // ISO date string (YYYY-MM-DD)
  merchant: string;
  amount: number; // positive = income, negative = expense
  category: Category;
  status: TransactionStatus;
  note?: string;
}

export interface Tag {
  id: string;
  name: string;
  color: string; // hex color
  emoji?: string;
}

export interface FilterState {
  search: string;
  dateRange: "all" | "this-week" | "this-month" | "last-month";
  categories: Category[];
  minAmount: number;
  maxAmount: number;
  tags: string[]; // tag ids
  showPending: boolean;
}

export type CategoryMeta = {
  emoji: string;
  bg: string;
  text: string;
  label: string;
};

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  Groceries: {
    emoji: "🛒",
    bg: "bg-[#B5D1CA]/40",
    text: "text-[#5A8A7C]",
    label: "Groceries",
  },
  Dining: {
    emoji: "🍽️",
    bg: "bg-[#E8A89E]/30",
    text: "text-[#A8564A]",
    label: "Dining",
  },
  Transport: {
    emoji: "🚌",
    bg: "bg-[#F2D498]/40",
    text: "text-[#C8963D]",
    label: "Transport",
  },
  Entertainment: {
    emoji: "🎬",
    bg: "bg-purple-100",
    text: "text-purple-700",
    label: "Entertainment",
  },
  Shopping: {
    emoji: "🛍️",
    bg: "bg-pink-100",
    text: "text-pink-700",
    label: "Shopping",
  },
  Bills: {
    emoji: "💡",
    bg: "bg-amber-100",
    text: "text-amber-700",
    label: "Bills",
  },
  Income: {
    emoji: "💰",
    bg: "bg-green-100",
    text: "text-green-700",
    label: "Income",
  },
};

export const TAG_COLORS = [
  "#E8B863", // gold
  "#7FA99B", // sage
  "#D17B6F", // terra
  "#7B9ED9", // blue
  "#B07DD9", // purple
  "#D97BB0", // pink
  "#7DD9A0", // mint
  "#D9C07B", // sand
];

export const DEFAULT_TAGS: Tag[] = [
  { id: "home", name: "Home", color: "#7FA99B", emoji: "🏠" },
  { id: "travel", name: "Travel", color: "#7B9ED9", emoji: "✈️" },
  { id: "health", name: "Health", color: "#7DD9A0", emoji: "💊" },
  { id: "education", name: "Education", color: "#B07DD9", emoji: "🎓" },
  { id: "gifts", name: "Gifts", color: "#D97BB0", emoji: "🎁" },
];
