"use client";

import { useRef } from "react";
import { motion, PanInfo, useMotionValue, animate } from "framer-motion";
import { Transaction, Tag } from "@/lib/types";
import { CategoryIcon } from "./CategoryIcon";
import { cn } from "@/lib/utils";

interface Props {
  transaction: Transaction;
  tags: Tag[];
  onTap: (t: Transaction) => void;
  onQuickTag: (t: Transaction) => void;
  index: number;
}

function formatAmount(amount: number) {
  const abs = Math.abs(amount);
  const str = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(abs);
  return amount > 0 ? `+${str}` : `-${str}`;
}

export function TransactionItem({
  transaction,
  tags,
  onTap,
  onQuickTag,
  index,
}: Props) {
  const x = useMotionValue(0);
  const constraintsRef = useRef(null);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 60) {
      onQuickTag(transaction);
    }
    animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
  };

  const isIncome = transaction.amount > 0;
  const isPending = transaction.status === "pending";

  return (
    <motion.div
      ref={constraintsRef}
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04, ease: "easeOut" }}
      className="relative overflow-hidden"
    >
      {/* Swipe reveal: quick tag */}
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center shadow-md">
          <span className="text-lg">🏷️</span>
        </div>
      </div>

      <motion.button
        drag="x"
        dragConstraints={{ left: 0, right: 80 }}
        dragElastic={0.2}
        style={{ x }}
        onDragEnd={handleDragEnd}
        onClick={() => onTap(transaction)}
        className="relative w-full flex items-center gap-3 px-4 py-3.5 bg-white hover:bg-cream/80 active:bg-cream transition-colors text-left cursor-pointer no-select"
        whileTap={{ scale: 0.99 }}
      >
        <CategoryIcon category={transaction.category} size="md" />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-semibold text-warm-brown truncate">
              {transaction.merchant}
            </p>
            {isPending && (
              <span className="flex-shrink-0 text-[9px] font-bold uppercase tracking-wider text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded-full">
                Pending
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <p className="text-xs text-warm-gray">{transaction.category}</p>
            {tags.length > 0 && (
              <div className="flex gap-1">
                {tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag.id}
                    className="text-[9px] font-medium px-1.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: tag.color }}
                  >
                    {tag.emoji} {tag.name}
                  </span>
                ))}
                {tags.length > 2 && (
                  <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-muted text-warm-gray">
                    +{tags.length - 2}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="text-right flex-shrink-0">
          <p
            className={cn(
              "text-sm font-bold",
              isIncome ? "text-green-600" : "text-warm-brown",
              isPending && "opacity-50"
            )}
          >
            {formatAmount(transaction.amount)}
          </p>
        </div>
      </motion.button>
    </motion.div>
  );
}
