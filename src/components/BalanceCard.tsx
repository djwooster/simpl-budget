"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

interface Props {
  balance: number;
  spendChange: number; // % vs last month (negative = spent less)
  thisMonthSpend: number;
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(n);
}

function AnimatedNumber({ value }: { value: number }) {
  const motionVal = useMotionValue(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(motionVal, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate(v) {
        if (ref.current) {
          ref.current.textContent = formatCurrency(v);
        }
      },
    });
    return controls.stop;
  }, [value, motionVal]);

  return (
    <span ref={ref}>{formatCurrency(0)}</span>
  );
}

export function BalanceCard({ balance, spendChange, thisMonthSpend }: Props) {
  const isPositiveChange = spendChange <= 0; // spending less = good

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl mx-4 mt-4"
      style={{
        background: "linear-gradient(135deg, #E8B863 0%, #D4A355 40%, #C8963D 100%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-white/10" />
      <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-white/10" />
      <div className="absolute top-4 right-16 w-12 h-12 rounded-full bg-white/10" />

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-amber-900/60 text-xs font-medium tracking-wider uppercase">
              Total Balance
            </p>
            <p className="text-amber-900/70 text-sm font-medium mt-0.5">
              Hey, Jordan 👋
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-lg">🐿️</span>
          </div>
        </div>

        {/* Balance */}
        <div className="mb-5">
          <h1 className="text-4xl font-bold text-amber-950 tracking-tight leading-none">
            <AnimatedNumber value={balance} />
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                isPositiveChange
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {isPositiveChange ? "↓" : "↑"}{" "}
              {Math.abs(spendChange).toFixed(0)}% spending
            </span>
            <span className="text-amber-900/50 text-xs">vs last month</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex gap-3">
          <div className="flex-1 bg-white/20 rounded-2xl p-3">
            <p className="text-amber-900/60 text-[10px] font-medium uppercase tracking-wider mb-1">
              Spent this month
            </p>
            <p className="text-amber-950 text-sm font-bold">
              {formatCurrency(thisMonthSpend)}
            </p>
          </div>
          <div className="flex-1 bg-white/20 rounded-2xl p-3">
            <p className="text-amber-900/60 text-[10px] font-medium uppercase tracking-wider mb-1">
              Account
            </p>
            <p className="text-amber-950 text-sm font-bold">•••• 4821</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
