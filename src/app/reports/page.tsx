"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  MOCK_TRANSACTIONS,
  getMonthlyTotals,
  getCategoryTotals,
  getTopMerchants,
} from "@/lib/mock-data";
import { CATEGORY_META, Category } from "@/lib/types";

const CHART_COLORS = [
  "#E8B863",
  "#7FA99B",
  "#D17B6F",
  "#7B9ED9",
  "#B07DD9",
  "#D97BB0",
  "#7DD9A0",
];

function fmt(n: number) {
  if (n >= 1000)
    return `$${(n / 1000).toFixed(1)}k`;
  return `$${Math.round(n)}`;
}

function fmtFull(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(n);
}

function InsightCard({
  emoji,
  text,
  delay,
}: {
  emoji: string;
  text: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="flex items-start gap-3 bg-white rounded-2xl p-4 border border-border shadow-sm"
    >
      <span className="text-2xl leading-none flex-shrink-0">{emoji}</span>
      <p className="text-sm text-warm-brown leading-snug">{text}</p>
    </motion.div>
  );
}

export default function ReportsPage() {
  const monthlyTotals = useMemo(
    () => getMonthlyTotals(MOCK_TRANSACTIONS),
    []
  );
  const categoryTotals = useMemo(
    () => getCategoryTotals(MOCK_TRANSACTIONS),
    []
  );
  const topMerchants = useMemo(() => getTopMerchants(MOCK_TRANSACTIONS), []);

  // Generate friendly insights
  const insights = useMemo(() => {
    const results: { emoji: string; text: string }[] = [];

    const feb = monthlyTotals.find((m) => m.month === "2026-02");
    const jan = monthlyTotals.find((m) => m.month === "2026-01");

    if (feb && jan) {
      const diningFeb = MOCK_TRANSACTIONS.filter(
        (t) => t.date.startsWith("2026-02") && t.category === "Dining"
      ).reduce((s, t) => s + Math.abs(t.amount), 0);

      const diningJan = MOCK_TRANSACTIONS.filter(
        (t) => t.date.startsWith("2026-01") && t.category === "Dining"
      ).reduce((s, t) => s + Math.abs(t.amount), 0);

      if (diningJan > 0) {
        const pct = Math.round(((diningFeb - diningJan) / diningJan) * 100);
        if (pct < 0) {
          results.push({
            emoji: "🎉",
            text: `You spent ${Math.abs(pct)}% less on dining this month! You're practically a home chef.`,
          });
        } else {
          results.push({
            emoji: "🍽️",
            text: `Dining spend is up ${pct}% this month — treating yourself? No judgment.`,
          });
        }
      }

      const savingsRate =
        feb.income > 0
          ? Math.round(((feb.income - feb.expenses) / feb.income) * 100)
          : 0;
      if (savingsRate > 0) {
        results.push({
          emoji: "💪",
          text: `You're saving about ${savingsRate}% of your income this month. That's genuinely great!`,
        });
      }

      const topCat = categoryTotals[0];
      if (topCat) {
        results.push({
          emoji: CATEGORY_META[topCat.category as Category]?.emoji ?? "📊",
          text: `${topCat.category} is your biggest spending category at ${fmtFull(topCat.total)}. Worth keeping an eye on.`,
        });
      }
    }

    results.push({
      emoji: "🐿️",
      text: `You're on a roll! Keep tracking and you'll spot patterns in no time.`,
    });

    return results;
  }, [monthlyTotals, categoryTotals]);

  const currentMonth = monthlyTotals.find((m) => m.month === "2026-02");

  return (
    <main className="min-h-screen bg-[#FAF8F3] pb-28">
      {/* Header */}
      <div className="px-4 pt-12 pb-4">
        <h1 className="text-2xl font-bold text-warm-brown">Reports</h1>
        <p className="text-xs text-warm-gray mt-0.5">Your money story, told simply</p>
      </div>

      {/* Summary cards */}
      {currentMonth && (
        <div className="px-4 grid grid-cols-2 gap-3 mb-5">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-4 border border-border shadow-sm"
          >
            <p className="text-xs text-warm-gray uppercase tracking-wider font-medium mb-1">
              Income
            </p>
            <p className="text-xl font-bold text-green-600">
              {fmtFull(currentMonth.income)}
            </p>
            <p className="text-[10px] text-warm-gray mt-0.5">Feb 2026</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl p-4 border border-border shadow-sm"
          >
            <p className="text-xs text-warm-gray uppercase tracking-wider font-medium mb-1">
              Expenses
            </p>
            <p className="text-xl font-bold text-terra">
              {fmtFull(currentMonth.expenses)}
            </p>
            <p className="text-[10px] text-warm-gray mt-0.5">Feb 2026</p>
          </motion.div>
        </div>
      )}

      {/* Income vs Expenses chart */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mx-4 mb-5 bg-white rounded-2xl p-4 border border-border shadow-sm"
      >
        <h2 className="text-sm font-bold text-warm-brown mb-3">
          Income vs Expenses
        </h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={monthlyTotals} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE6" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: "#8B7E74" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={fmt}
              tick={{ fontSize: 10, fill: "#8B7E74" }}
              axisLine={false}
              tickLine={false}
              width={36}
            />
            <Tooltip
              formatter={(value) => [fmtFull(Number(value))]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E8E4DC",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                fontSize: 12,
              }}
            />
            <Bar dataKey="income" fill="#7FA99B" radius={[4, 4, 0, 0]} name="Income" />
            <Bar dataKey="expenses" fill="#E8B863" radius={[4, 4, 0, 0]} name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2 justify-center">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-sage" />
            <span className="text-xs text-warm-gray">Income</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gold" />
            <span className="text-xs text-warm-gray">Expenses</span>
          </div>
        </div>
      </motion.section>

      {/* 6-month net trend */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mx-4 mb-5 bg-white rounded-2xl p-4 border border-border shadow-sm"
      >
        <h2 className="text-sm font-bold text-warm-brown mb-3">Net Savings Trend</h2>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart
            data={monthlyTotals.map((m) => ({
              ...m,
              net: m.income - m.expenses,
            }))}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE6" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: "#8B7E74" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={fmt}
              tick={{ fontSize: 10, fill: "#8B7E74" }}
              axisLine={false}
              tickLine={false}
              width={36}
            />
            <Tooltip
              formatter={(value) => [fmtFull(Number(value)), "Net"]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E8E4DC",
                fontSize: 12,
              }}
            />
            <Line
              type="monotone"
              dataKey="net"
              stroke="#7FA99B"
              strokeWidth={2.5}
              dot={{ fill: "#7FA99B", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.section>

      {/* Spending by category */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mx-4 mb-5 bg-white rounded-2xl p-4 border border-border shadow-sm"
      >
        <h2 className="text-sm font-bold text-warm-brown mb-4">
          Spending by Category
        </h2>
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <PieChart width={130} height={130}>
              <Pie
                data={categoryTotals}
                dataKey="total"
                nameKey="category"
                cx="50%"
                cy="50%"
                innerRadius={38}
                outerRadius={60}
                paddingAngle={2}
              >
                {categoryTotals.map((_, i) => (
                  <Cell
                    key={i}
                    fill={CHART_COLORS[i % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </div>
          <div className="flex-1 space-y-2">
            {categoryTotals.map((item, i) => {
              const meta = CATEGORY_META[item.category as Category];
              const total = categoryTotals.reduce((s, c) => s + c.total, 0);
              const pct = Math.round((item.total / total) * 100);
              return (
                <div key={item.category} className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{
                      backgroundColor: CHART_COLORS[i % CHART_COLORS.length],
                    }}
                  />
                  <span className="text-xs text-warm-gray flex-1 truncate">
                    {meta?.emoji} {item.category}
                  </span>
                  <span className="text-xs font-semibold text-warm-brown">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Top merchants */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mx-4 mb-5 bg-white rounded-2xl p-4 border border-border shadow-sm"
      >
        <h2 className="text-sm font-bold text-warm-brown mb-3">Top Merchants</h2>
        <div className="space-y-3">
          {topMerchants.map((m, i) => {
            const max = topMerchants[0].total;
            return (
              <div key={m.merchant}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-warm-brown font-medium truncate flex-1 mr-2">
                    {i + 1}. {m.merchant}
                  </span>
                  <span className="text-sm font-bold text-warm-brown flex-shrink-0">
                    {fmtFull(m.total)}
                  </span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(m.total / max) * 100}%` }}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.5, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: CHART_COLORS[i % CHART_COLORS.length],
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* Friendly insights */}
      <div className="mx-4">
        <h2 className="text-sm font-bold text-warm-brown mb-3">
          ✨ Insights
        </h2>
        <div className="space-y-3">
          {insights.map((ins, i) => (
            <InsightCard
              key={i}
              emoji={ins.emoji}
              text={ins.text}
              delay={0.45 + i * 0.08}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
