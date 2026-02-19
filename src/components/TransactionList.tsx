"use client";

import { motion } from "framer-motion";
import { Transaction, Tag } from "@/lib/types";
import { TransactionItem } from "./TransactionItem";

interface Group {
  date: string;
  transactions: Transaction[];
}

interface Props {
  groups: Group[];
  txTags: Record<string, string[]>;
  allTags: Tag[];
  onTap: (t: Transaction) => void;
  onQuickTag: (t: Transaction) => void;
  isLoading?: boolean;
}

function formatDateLabel(dateStr: string) {
  const today = new Date("2026-02-19");
  const date = new Date(dateStr + "T00:00:00");
  const diff = Math.floor(
    (today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (diff < 7)
    return date.toLocaleDateString("en-US", { weekday: "long" });

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: date.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
  });
}

function formatDayTotal(transactions: Transaction[]) {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  const abs = Math.abs(total);
  const str = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(abs);
  return total > 0 ? `+${str}` : `-${str}`;
}

function SkeletonRow() {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="w-10 h-10 rounded-full skeleton flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 w-32 rounded-full skeleton" />
        <div className="h-2.5 w-20 rounded-full skeleton" />
      </div>
      <div className="h-3.5 w-16 rounded-full skeleton" />
    </div>
  );
}

export function TransactionList({
  groups,
  txTags,
  allTags,
  onTap,
  onQuickTag,
  isLoading = false,
}: Props) {
  if (isLoading) {
    return (
      <div className="mt-4 bg-white rounded-2xl mx-4 overflow-hidden border border-border divide-y divide-border/60">
        {[...Array(5)].map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    );
  }

  if (groups.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-4 mt-6 text-center py-12 bg-white rounded-2xl border border-border"
      >
        <p className="text-4xl mb-3">🔍</p>
        <p className="text-warm-brown font-semibold">Nothing to see here</p>
        <p className="text-warm-gray text-sm mt-1 text-balance">
          Try adjusting your filters or search for something else
        </p>
      </motion.div>
    );
  }

  let globalIndex = 0;

  return (
    <div className="mt-4 px-4 pb-28 space-y-4">
      {groups.map(({ date, transactions }) => (
        <div key={date}>
          {/* Date header */}
          <div className="flex items-center justify-between mb-1.5 px-1">
            <p className="text-xs font-semibold text-warm-gray">
              {formatDateLabel(date)}
            </p>
            <p className="text-xs font-medium text-warm-gray">
              {formatDayTotal(transactions)}
            </p>
          </div>

          {/* Transaction cards */}
          <div className="bg-white rounded-2xl overflow-hidden border border-border divide-y divide-border/60 shadow-sm">
            {transactions.map((t) => {
              const tagIds = txTags[t.id] ?? [];
              const tags = tagIds
                .map((id) => allTags.find((tag) => tag.id === id))
                .filter(Boolean) as Tag[];
              const idx = globalIndex++;
              return (
                <TransactionItem
                  key={t.id}
                  transaction={t}
                  tags={tags}
                  onTap={onTap}
                  onQuickTag={onQuickTag}
                  index={idx}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
