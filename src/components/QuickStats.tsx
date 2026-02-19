"use client";

import { motion, Variants } from "framer-motion";
import { Category, CATEGORY_META } from "@/lib/types";

interface Props {
  weekSpend: number;
  biggestPurchase?: { merchant: string; amount: number };
  topCategory?: { name: string; amount: number };
}

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(n));
}

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function QuickStats({ weekSpend, biggestPurchase, topCategory }: Props) {
  const topMeta = topCategory
    ? CATEGORY_META[topCategory.name as Category]
    : null;

  return (
    <div className="px-4 mt-4">
      <p className="text-xs font-semibold text-warm-gray uppercase tracking-wider mb-3">
        This Month at a Glance
      </p>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-3 gap-2"
      >
        {/* This week */}
        <motion.div
          variants={item}
          className="bg-white rounded-2xl p-3 shadow-sm border border-border"
        >
          <span className="text-xl leading-none">📅</span>
          <p className="text-[10px] font-medium text-warm-gray mt-2 leading-tight">
            This week
          </p>
          <p className="text-sm font-bold text-warm-brown mt-0.5">
            {fmt(weekSpend)}
          </p>
        </motion.div>

        {/* Biggest */}
        <motion.div
          variants={item}
          className="bg-white rounded-2xl p-3 shadow-sm border border-border"
        >
          <span className="text-xl leading-none">🏷️</span>
          <p className="text-[10px] font-medium text-warm-gray mt-2 leading-tight">
            Biggest
          </p>
          <p className="text-sm font-bold text-warm-brown mt-0.5">
            {biggestPurchase ? fmt(biggestPurchase.amount) : "—"}
          </p>
          {biggestPurchase && (
            <p className="text-[9px] text-warm-gray truncate">
              {biggestPurchase.merchant}
            </p>
          )}
        </motion.div>

        {/* Top category */}
        <motion.div
          variants={item}
          className="bg-white rounded-2xl p-3 shadow-sm border border-border"
        >
          <span className="text-xl leading-none">
            {topMeta?.emoji ?? "📊"}
          </span>
          <p className="text-[10px] font-medium text-warm-gray mt-2 leading-tight">
            Top category
          </p>
          <p className="text-sm font-bold text-warm-brown mt-0.5 truncate">
            {topCategory?.name ?? "—"}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
