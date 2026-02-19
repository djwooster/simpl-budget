"use client";

import { useMemo } from "react";
import { Transaction, FilterState, Category } from "@/lib/types";
import { MOCK_TRANSACTIONS } from "@/lib/mock-data";

const TODAY = "2026-02-19";

function getWeekStart(): string {
  const d = new Date(TODAY);
  const day = d.getDay(); // 0=Sun
  d.setDate(d.getDate() - day);
  return d.toISOString().slice(0, 10);
}

function getMonthStart(offset = 0): string {
  const d = new Date(TODAY);
  d.setDate(1);
  d.setMonth(d.getMonth() - offset);
  return d.toISOString().slice(0, 10);
}

function getMonthEnd(offset = 0): string {
  const d = new Date(TODAY);
  d.setDate(1);
  d.setMonth(d.getMonth() - offset + 1);
  d.setDate(0); // last day of previous month
  return d.toISOString().slice(0, 10);
}

export function useTransactions(
  filter: FilterState,
  txTags: Record<string, string[]>
) {
  const filtered = useMemo(() => {
    let txs = MOCK_TRANSACTIONS;

    // Search
    if (filter.search.trim()) {
      const q = filter.search.toLowerCase();
      txs = txs.filter(
        (t) =>
          t.merchant.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          (t.note?.toLowerCase().includes(q) ?? false)
      );
    }

    // Date range
    if (filter.dateRange !== "all") {
      let from: string;
      let to: string = TODAY;
      if (filter.dateRange === "this-week") {
        from = getWeekStart();
      } else if (filter.dateRange === "this-month") {
        from = getMonthStart(0);
      } else {
        from = getMonthStart(1);
        to = getMonthEnd(1);
      }
      txs = txs.filter((t) => t.date >= from && t.date <= to);
    }

    // Categories
    if (filter.categories.length > 0) {
      txs = txs.filter((t) =>
        filter.categories.includes(t.category as Category)
      );
    }

    // Amount range (applies to absolute value)
    if (filter.minAmount > 0) {
      txs = txs.filter((t) => Math.abs(t.amount) >= filter.minAmount);
    }
    if (filter.maxAmount < 2000) {
      txs = txs.filter((t) => Math.abs(t.amount) <= filter.maxAmount);
    }

    // Tags
    if (filter.tags.length > 0) {
      txs = txs.filter((t) => {
        const tTags = txTags[t.id] ?? [];
        return filter.tags.some((tagId) => tTags.includes(tagId));
      });
    }

    // Pending
    if (!filter.showPending) {
      txs = txs.filter((t) => t.status !== "pending");
    }

    return txs;
  }, [filter, txTags]);

  // Group by date
  const grouped = useMemo(() => {
    const groups: Record<string, Transaction[]> = {};
    for (const t of filtered) {
      if (!groups[t.date]) groups[t.date] = [];
      groups[t.date].push(t);
    }
    return Object.entries(groups)
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([date, transactions]) => ({ date, transactions }));
  }, [filtered]);

  // Quick stats (current month only)
  const stats = useMemo(() => {
    const thisMonth = MOCK_TRANSACTIONS.filter(
      (t) => t.date >= getMonthStart(0)
    );
    const lastMonth = MOCK_TRANSACTIONS.filter(
      (t) => t.date >= getMonthStart(1) && t.date <= getMonthEnd(1)
    );

    const balance = MOCK_TRANSACTIONS.reduce((sum, t) => sum + t.amount, 0);

    const thisMonthSpend = thisMonth
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const lastMonthSpend = lastMonth
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const weekStart = getWeekStart();
    const weekSpend = MOCK_TRANSACTIONS.filter(
      (t) => t.amount < 0 && t.date >= weekStart
    ).reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const biggestPurchase = thisMonth
      .filter((t) => t.amount < 0)
      .sort((a, b) => a.amount - b.amount)[0];

    const catSpend: Record<string, number> = {};
    for (const t of thisMonth) {
      if (t.amount < 0) {
        catSpend[t.category] = (catSpend[t.category] ?? 0) + Math.abs(t.amount);
      }
    }
    const topCategory = Object.entries(catSpend).sort(
      ([, a], [, b]) => b - a
    )[0];

    return {
      balance,
      thisMonthSpend,
      lastMonthSpend,
      spendChange:
        lastMonthSpend > 0
          ? ((thisMonthSpend - lastMonthSpend) / lastMonthSpend) * 100
          : 0,
      weekSpend,
      biggestPurchase,
      topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
    };
  }, []);

  return { filtered, grouped, stats };
}
